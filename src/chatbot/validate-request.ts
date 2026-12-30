// ============================================
// Atlas Munich – checking a chat request
//
// The body comes from the open internet. Everything in it is checked here once,
// so the route and the prompt builder can trust its shape. Unknown personas and
// malformed messages are refused; the optional context is dropped when it makes
// no sense, because a wrong path should not cost anyone their answer.
// ============================================

import { defaultLocale, locales, type Locale } from "@/i18n/routing";
import { getGuideBySlug } from "@/data/guides";
import { isGuideAskSlug, type GuideSlipContext } from "@/lib/guide-ask";
import { CHATBOT_CONFIG, type ChatbotType } from "./types";

/** How many turns of history to carry. Older turns rarely change the answer. */
const MAX_HISTORY_MESSAGES = 20;
/** Guard against a pasted contract or listing blowing up the context. */
const MAX_MESSAGE_CHARS = 8000;
/** Reject oversized payloads before we even slice/filter them. */
const MAX_INCOMING_MESSAGES = 100;
const MAX_PATH_CHARS = 200;
/** What an uploaded letter without a question means. */
const ATTACHMENT_ONLY_QUESTION = "Explain this document and tell me what I need to do.";

export interface ValidChatRequest {
  messages: { role: "user" | "assistant"; content: string }[];
  chatbotType: ChatbotType;
  locale: Locale;
  currentPath: string;
  declinedHandoffs: ChatbotType[];
  userLocation?: { lat: number; lng: number };
  guideSlip?: GuideSlipContext;
  /** Unchecked: validateAndBuildAttachmentParts reads the files themselves. */
  attachments?: unknown;
}

export type ChatRequestResult =
  | { ok: true; request: ValidChatRequest }
  | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isChatbotType(value: unknown): value is ChatbotType {
  return typeof value === "string" && Object.hasOwn(CHATBOT_CONFIG, value);
}

/** A path on this site and nothing else: it ends up inside the system prompt. */
function parsePath(value: unknown): string {
  if (typeof value !== "string" || value.length > MAX_PATH_CHARS) return "/";
  return /^\/[a-z0-9/_-]*$/i.test(value) ? value : "/";
}

function parseLocation(value: unknown): { lat: number; lng: number } | undefined {
  if (!isRecord(value)) return undefined;
  const { lat, lng } = value;
  if (typeof lat !== "number" || typeof lng !== "number") return undefined;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return undefined;
  return { lat, lng };
}

function parseGuideSlip(value: unknown): GuideSlipContext | undefined {
  if (!isRecord(value)) return undefined;
  const { slug, documents } = value;
  if (typeof slug !== "string" || !isGuideAskSlug(slug)) return undefined;
  if (!Array.isArray(documents) || documents.length > 32) return undefined;
  const guide = getGuideBySlug(slug);
  if (!guide) return undefined;

  const submitted = new Map<string, boolean>();
  for (const entry of documents) {
    if (!isRecord(entry) || typeof entry.id !== "string" || typeof entry.checked !== "boolean") {
      return undefined;
    }
    if (submitted.has(entry.id)) return undefined;
    submitted.set(entry.id, entry.checked);
  }
  return {
    slug,
    documents: (guide.dossier?.documents ?? []).flatMap(({ id }) =>
      submitted.has(id) ? [{ id, checked: submitted.get(id) === true }] : []
    ),
  };
}

export function parseChatRequest(body: unknown): ChatRequestResult {
  if (!isRecord(body)) return { ok: false, error: "Invalid request body" };

  const { messages, chatbotType, locale } = body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return { ok: false, error: "Messages array is required" };
  }
  if (messages.length > MAX_INCOMING_MESSAGES) {
    return { ok: false, error: "Too many messages in request" };
  }
  if (!isChatbotType(chatbotType)) return { ok: false, error: "Unknown chatbot type" };

  const guideSlip = parseGuideSlip(body.guideSlip);
  if (
    body.guideSlip !== undefined &&
    (!guideSlip ||
      chatbotType !== "zellija" ||
      messages.length !== 1 ||
      !isRecord(messages[0]) ||
      messages[0].role !== "user" ||
      body.attachments != null)
  ) {
    return { ok: false, error: "Invalid guide reply slip" };
  }

  const hasAttachments = Array.isArray(body.attachments) && body.attachments.length > 0;
  const last: unknown = messages.at(-1);
  const turns =
    hasAttachments && isRecord(last) && last.role === "user" && !String(last.content ?? "").trim()
      ? [...messages.slice(0, -1), { role: "user", content: ATTACHMENT_ONLY_QUESTION }]
      : messages;

  const conversation = turns
    .slice(-MAX_HISTORY_MESSAGES)
    .filter(
      (message): message is { role: unknown; content: string } =>
        isRecord(message) && typeof message.content === "string" && message.content.trim() !== ""
    )
    .map(({ role, content }) => ({
      role: role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: content.slice(0, MAX_MESSAGE_CHARS),
    }));
  if (conversation.at(-1)?.role !== "user") return { ok: false, error: "No usable messages" };

  return {
    ok: true,
    request: {
      messages: conversation,
      chatbotType,
      locale: locales.find((known) => known === locale) ?? defaultLocale,
      currentPath: guideSlip ? `/guides/${guideSlip.slug}` : parsePath(body.currentPath),
      declinedHandoffs: Array.isArray(body.declinedHandoffs)
        ? [...new Set(body.declinedHandoffs.filter(isChatbotType))]
        : [],
      userLocation: guideSlip ? undefined : parseLocation(body.userLocation),
      ...(guideSlip ? { guideSlip } : {}),
      ...(body.attachments != null ? { attachments: body.attachments } : {}),
    },
  };
}
