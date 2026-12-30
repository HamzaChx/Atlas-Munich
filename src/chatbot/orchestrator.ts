// ============================================
// Atlas Munich Chatbot – Multi-step orchestration pipeline
//
// Pipeline per turn:
//   1. Classify (fast gpt-6-luna + heuristic fallback):
//      detects language (including Darija Arabic & Arabizi), intent,
//      high-stakes legal/visa/medical queries, and live web-search need,
//      plus generates clean English/German search keywords for cross-lingual retrieval.
//   2. Retrieve:
//      the same three-language search as the site (src/data/content-search.ts),
//      carrying SHA-256 content hashes and the date the facts were last checked.
//   3. Answer (gpt-6-luna; medium reasoning effort on high-stakes/multimodal):
//      grounded system prompt + persona tools + allowlisted official German/Munich
//      webSearch when needed.
//   4. Traceability:
//      attaches trace/version/model/grounding/source response headers and logs
//      a privacy-safe JSON trace on completion.
// ============================================

import {
  generateObject,
  jsonSchema,
  streamText,
  stepCountIs,
  type ModelMessage,
  type StopCondition,
  type ToolSet,
} from "ai";
import type { Locale } from "@/i18n/routing";
import { getGuideBySlug } from "@/data/guides";
import type { GuideSlipContext } from "@/lib/guide-ask";
import { logFailure } from "@/lib/log-failure";
import { buildSystemPrompt, PROMPT_VERSION } from "./prompt-builder";
import { toolsForChatbot } from "./tools";
import { resolveModel, REASONING_EFFORT, type ModelTier, type ResolvedModel } from "./models";
import {
  retrieveGroundedContext,
  formatRetrievedContextForPrompt,
  formatOpenGuideContext,
  formatGuideSlipContext,
  type RetrievalResult,
} from "./retrieval";
import { generateTraceId, logAskTrace, extractDomains, type GroundingMode } from "./trace-log";
import type { ChatbotType } from "./types";

export interface TurnClassification {
  intent: string;
  language: "en" | "fr" | "de" | "ary" | "other";
  script: "latin" | "arabic";
  needsWeb: boolean;
  highStakes: boolean;
  searchQuery: string;
}

/**
 * A turn may search, show a card and then write: three steps, plus one spare
 * for a second search. Every step is a model call, so the number is also a
 * ceiling on what one question can cost.
 */
const MAX_STEPS = 4;

/** Follow-up chips close an answer, so once they are out there is nothing left
    to say and another model call would only repeat it. */
const answeredWithFollowUps: StopCondition<ToolSet> = ({ steps }) => {
  const calls = steps.at(-1)?.toolCalls ?? [];
  return (
    calls.length > 0 &&
    calls.every((call) => call.toolName === "suggestFollowUps") &&
    steps.some((step) => step.text.trim() !== "")
  );
};

const ARABIC_SCRIPT_RE = /[\u0600-\u06ff]/;
const ARABIZI_DARIJA_RE =
  /\b(ch7al|wach|kifach|bghit|3andi|machi|kayn|kayna|f\s?munich|dial|dyal|wra9|l7al|l7all|darori|khassni|khasni|chno|achno|fin|mnin|mzyan|bzaf|bezaf)\b/i;
const HIGH_STAKES_RE =
  /\b(visa|aufenthaltstitel|fiktionsbescheinigung|ausl[aä]nderbeh[oö]rde|deport|reject|ablehnung|k[uü]ndigung|mietvertrag|contract|legal|lawyer|anwalt|mahnung|inkasso|finanzamt|steuer|emergency|notaufnahme|chest pain|suicid|blood|scam|fraud|betrug)\b/i;
const LIVE_WEB_RE =
  /\b(2025|2026|2027|current|latest|new fee|price|cost|how much|deadline|opening hours|termin|appointment|deutschlandticket|semesterticket|rundfunkbeitrag|bafoeg|baf[oö]g|sperrkonto|minimum wage|mindestlohn|kvr|official|law|gesetz)\b/i;

/** Zero-latency fallback classifier if the LLM classifier times out or errors. */
function heuristicClassify(message: string, fallbackLocale: string): TurnClassification {
  const hasArabic = ARABIC_SCRIPT_RE.test(message);
  const hasArabizi = ARABIZI_DARIJA_RE.test(message);

  let language: TurnClassification["language"] =
    fallbackLocale === "fr" || fallbackLocale === "de" ? fallbackLocale : "en";
  if (hasArabic || hasArabizi) {
    language = "ary";
  }

  return {
    intent: "general",
    language,
    script: hasArabic ? "arabic" : "latin",
    needsWeb: LIVE_WEB_RE.test(message),
    highStakes: HIGH_STAKES_RE.test(message),
    searchQuery: message.slice(0, 200),
  };
}

const CLASSIFICATION_SCHEMA = jsonSchema<TurnClassification>({
  type: "object",
  properties: {
    intent: {
      type: "string",
      description:
        "Short category label: bureaucracy, housing, healthcare, academic, places, cost, legal, site-info, or general.",
    },
    language: {
      type: "string",
      enum: ["en", "fr", "de", "ary", "other"],
      description:
        "Detected language of the user message. Use 'ary' for Moroccan Darija (whether written in Arabic script or Latin Arabizi).",
    },
    script: {
      type: "string",
      enum: ["latin", "arabic"],
      description: "Script used by the user message.",
    },
    needsWeb: {
      type: "boolean",
      description:
        "True if the question asks about live fees, deadlines, ticket prices, official Munich/German regulations, or facts that change over time.",
    },
    highStakes: {
      type: "boolean",
      description:
        "True for visas, residence permits, KVR rejections, rental contracts/scams, German official letters/fines, tax law, or serious medical questions.",
    },
    searchQuery: {
      type: "string",
      description:
        "Concise English and German keywords for searching Munich relocation guides (e.g. translate Darija/French questions into terms like 'Anmeldung KVR Wohnungsgeberbestätigung').",
    },
  },
  required: ["intent", "language", "script", "needsWeb", "highStakes", "searchQuery"],
  additionalProperties: false,
});

async function classifyTurn(
  latestUserMessage: string,
  locale: string,
  abortSignal?: AbortSignal
): Promise<TurnClassification> {
  const heuristic = heuristicClassify(latestUserMessage, locale);

  // Trivial greetings don't need a classifier round-trip.
  if (latestUserMessage.trim().length < 12 && !heuristic.highStakes && !heuristic.needsWeb) {
    return heuristic;
  }

  const timeoutSignal = AbortSignal.timeout(3500);
  const signal = abortSignal ? AbortSignal.any([abortSignal, timeoutSignal]) : timeoutSignal;

  try {
    const classifierModel = resolveModel("classifier");
    const { object } = await generateObject({
      model: classifierModel.model,
      schema: CLASSIFICATION_SCHEMA,
      abortSignal: signal,
      maxOutputTokens: 256,
      providerOptions: {
        openai: { reasoningEffort: REASONING_EFFORT.classifier },
      },
      system:
        "You classify user messages for Atlas Munich (a guide for Moroccans in Munich, Germany). Detect Moroccan Darija accurately in both Arabic script and Latin Arabizi (e.g. 'ch7al', 'wach', 'kifach', 'bghit'). Produce concise English/German search keywords in searchQuery.",
      prompt: `UI locale: ${locale}\nUser message:\n${latestUserMessage.slice(0, 1200)}`,
    });

    return {
      ...object,
      // Never miss obvious Arabic script or high-stakes safety signals.
      script: ARABIC_SCRIPT_RE.test(latestUserMessage) ? "arabic" : object.script,
      highStakes: object.highStakes || heuristic.highStakes,
    };
  } catch {
    return heuristic;
  }
}

function resolveGroundingMode(
  retrieval: RetrievalResult,
  webSearchEnabled: boolean
): GroundingMode {
  const hasInternal =
    !retrieval.lowConfidence && (retrieval.chunks.length > 0 || retrieval.faqs.length > 0);
  if (hasInternal && webSearchEnabled) return "internal+web";
  if (hasInternal) return "internal";
  if (webSearchEnabled) return "web-only";
  return "low-confidence";
}

function buildSourceHeaderValue(retrieval: RetrievalResult): string {
  const seen = new Set<string>();
  const entries: string[] = [];
  for (const chunk of retrieval.chunks) {
    if (seen.has(chunk.slug)) continue;
    seen.add(chunk.slug);
    entries.push(`${chunk.slug}@${chunk.lastVerified}:${chunk.contentHash.slice(0, 8)}`);
  }
  return entries.slice(0, 5).join(", ");
}

export interface OrchestrateChatParams {
  conversation: ModelMessage[];
  chatbotType: ChatbotType;
  locale: Locale;
  currentPath: string;
  declinedHandoffs?: ChatbotType[];
  userLocation?: { lat: number; lng: number };
  guideSlip?: GuideSlipContext;
  attachmentMediaTypes?: string[];
  abortSignal?: AbortSignal;
}

function extractTextFromMessageContent(content: ModelMessage["content"]): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .filter((part): part is { type: "text"; text: string } => part.type === "text")
    .map((part) => part.text)
    .join("\n")
    .trim();
}

export async function orchestrateChatResponse(params: OrchestrateChatParams): Promise<Response> {
  const startedAt = Date.now();
  const traceId = generateTraceId();
  const {
    conversation,
    chatbotType,
    locale,
    currentPath,
    declinedHandoffs,
    userLocation,
    guideSlip,
    attachmentMediaTypes = [],
    abortSignal,
  } = params;

  const hasAttachments = attachmentMediaTypes.length > 0;
  const latestUserEntry = [...conversation].reverse().find((m) => m.role === "user");
  const latestUserMessage = latestUserEntry
    ? extractTextFromMessageContent(latestUserEntry.content)
    : "";

  // Step 1: Fast intent, language (incl. Darija), and stakes classification.
  const classification = await classifyTurn(latestUserMessage, locale, abortSignal);

  // Step 2: Deterministic hybrid retrieval over localized guides + FAQs.
  const activeGuide = guideSlip && getGuideBySlug(guideSlip.slug);
  const searchQuery = activeGuide ? `${latestUserMessage} ${activeGuide.title}` : latestUserMessage;
  const [retrieval, guideContext, slipContext] = await Promise.all([
    retrieveGroundedContext(searchQuery, locale, {
      maxChunks: 5,
      maxFaqs: 3,
      extraSearchQuery: classification.searchQuery,
    }),
    formatOpenGuideContext(currentPath, searchQuery, locale),
    guideSlip ? formatGuideSlipContext(guideSlip, locale) : "",
  ]);

  // Skip web search for pure site-about queries or place-map queries.
  const isPlaceOrAbout =
    classification.intent === "places" || classification.intent === "site-info";
  const webSearchEnabled = !isPlaceOrAbout && (classification.needsWeb || retrieval.lowConfidence);
  const groundingMode = resolveGroundingMode(retrieval, webSearchEnabled);

  // Step 3: Select tier (attachments or high-stakes → highStakes medium reasoning on gpt-6-luna).
  const isHighStakes = classification.highStakes || hasAttachments;
  const targetTier: ModelTier = isHighStakes ? "highStakes" : "default";
  let resolved: ResolvedModel = resolveModel(targetTier);
  let fallbackUsed = false;

  const retrievedContext = [formatRetrievedContextForPrompt(retrieval), guideContext, slipContext]
    .filter(Boolean)
    .join("\n\n");
  const systemPrompt = buildSystemPrompt(chatbotType, locale, currentPath, declinedHandoffs, {
    retrievedContext,
    detectedLanguage: classification.language,
    detectedScript: classification.script,
    webSearchEnabled,
    hasAttachments,
  });

  const availableTools = toolsForChatbot(chatbotType, locale, userLocation, {
    enableWebSearch: webSearchEnabled,
  });
  const tools = guideSlip
    ? {
        searchGuidesAndFaqs: availableTools.searchGuidesAndFaqs,
        ...(availableTools.webSearch ? { webSearch: availableTools.webSearch } : {}),
      }
    : availableTools;

  const startStream = (modelChoice: ResolvedModel) =>
    streamText({
      model: modelChoice.model,
      system: systemPrompt,
      messages: conversation,
      maxOutputTokens: 8192,
      abortSignal,
      tools,
      // Cards often come before the answer. The last step is for writing only,
      // so a turn can never spend all its steps on cards and end empty.
      prepareStep: ({ stepNumber }) =>
        stepNumber === MAX_STEPS - 1 ? { toolChoice: "none" as const } : undefined,
      stopWhen: [stepCountIs(MAX_STEPS), answeredWithFollowUps],
      onError: ({ error }) => logFailure(`Chat API error [${traceId}]:`, error),
      providerOptions: {
        openai: { reasoningEffort: REASONING_EFFORT[modelChoice.tier] },
      },
      onFinish: ({ usage, steps, sources }) => {
        const toolNames = Array.from(
          new Set(steps.flatMap((step) => step.toolCalls.map((call) => call.toolName)))
        );
        const webSourceDomains = extractDomains(
          (sources ?? []).map((src) => ("url" in src ? src.url : undefined))
        );

        logAskTrace({
          traceId,
          promptVersion: PROMPT_VERSION,
          persona: chatbotType,
          model: modelChoice.modelId,
          tier: modelChoice.tier,
          provider: modelChoice.provider,
          detectedLanguage: classification.language,
          detectedScript: classification.script,
          intent: classification.intent,
          highStakes: isHighStakes,
          groundingMode,
          webSearchEnabled,
          hasAttachments,
          attachmentMediaTypes,
          retrievedDocs: retrieval.chunks.map((c) => ({
            docId: c.docId,
            slug: c.slug,
            lastVerified: c.lastVerified,
            contentHash: c.contentHash,
            score: c.score,
          })),
          toolNames,
          webSourceDomains,
          inputTokens: usage?.inputTokens,
          outputTokens: usage?.outputTokens,
          latencyMs: Date.now() - startedAt,
          fallbackUsed,
        });
      },
    });

  let result;
  try {
    result = startStream(resolved);
  } catch (primaryError) {
    logFailure(`Chat API tier ${resolved.tier} failed, falling back [${traceId}]:`, primaryError);
    fallbackUsed = true;
    const fallbackTier: ModelTier = resolved.tier === "highStakes" ? "default" : "classifier";
    resolved = resolveModel(fallbackTier, true);
    result = startStream(resolved);
  }

  const sourcesHeader = buildSourceHeaderValue(retrieval);
  const guideSection =
    activeGuide &&
    retrieval.chunks
      .map(({ docId }) =>
        activeGuide.sections.find(({ id }) => docId === `${activeGuide.slug}#${id}`)
      )
      .find(Boolean);

  return result.toUIMessageStreamResponse({
    headers: {
      "x-atlas-trace-id": traceId,
      "x-atlas-prompt-version": PROMPT_VERSION,
      "x-atlas-model": resolved.modelId,
      "x-atlas-tier": resolved.tier,
      "x-atlas-provider": resolved.provider,
      "x-atlas-persona": chatbotType,
      "x-atlas-language": classification.language,
      "x-atlas-grounding": groundingMode,
      ...(hasAttachments ? { "x-atlas-multimodal": "true" } : {}),
      ...(sourcesHeader ? { "x-atlas-sources": sourcesHeader } : {}),
      ...(guideSection ? { "x-atlas-guide-section": guideSection.id } : {}),
    },
  });
}
