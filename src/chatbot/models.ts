// ============================================
// Atlas Munich Chatbot – Model tiers & web search grounding
//
// Centralises model selection, Vercel AI Gateway routing, and the official
// German/Munich web-search allowlist. Swap model IDs here without touching
// the route or orchestration logic.
// ============================================

import { gateway, type LanguageModel } from "ai";
import { openai } from "@ai-sdk/openai";

export type ModelTier = "classifier" | "default" | "highStakes";

/**
 * Env overrides allow tuning model IDs on Vercel without a redeploy.
 * Defaults use gpt-6-luna across all tiers ($0.10 in / $0.50 out, $0.01 cached,
 * 1.05M context, native vision/PDF), bumping reasoningEffort to "medium" for
 * high-stakes legal/visa/document turns. Override ATLAS_MODEL_HIGH_STAKES
 * (e.g. to gpt-6.1-terra) in Vercel env vars if you ever want a separate tier.
 */
export const MODEL_IDS: Record<ModelTier, string> = {
  classifier: process.env.ATLAS_MODEL_CLASSIFIER || "gpt-6-luna",
  default: process.env.ATLAS_MODEL_DEFAULT || "gpt-6-luna",
  highStakes: process.env.ATLAS_MODEL_HIGH_STAKES || "gpt-6-luna",
};

export const REASONING_EFFORT: Record<ModelTier, "low" | "medium"> = {
  classifier: "low",
  default: "low",
  highStakes: "medium",
};

export interface ResolvedModel {
  tier: ModelTier;
  modelId: string;
  provider: "vercel-ai-gateway" | "openai-direct";
  model: LanguageModel;
}

/** True when at least one upstream model key is configured. */
export function hasModelCredentials(): boolean {
  return Boolean(process.env.AI_GATEWAY_API_KEY || process.env.OPENAI_API_KEY);
}

/**
 * Resolves a LanguageModel for the requested tier.
 * Prefers Vercel AI Gateway when AI_GATEWAY_API_KEY is present (gives spend
 * caps, per-request cost logs, and provider fallbacks); falls back to direct
 * @ai-sdk/openai when only OPENAI_API_KEY is configured.
 */
export function resolveModel(tier: ModelTier, forceDirect = false): ResolvedModel {
  const modelId = MODEL_IDS[tier];
  const useGateway = !forceDirect && Boolean(process.env.AI_GATEWAY_API_KEY);

  if (useGateway) {
    return {
      tier,
      modelId,
      provider: "vercel-ai-gateway",
      model: gateway(`openai/${modelId}`),
    };
  }

  return {
    tier,
    modelId,
    provider: "openai-direct",
    model: openai(modelId),
  };
}

/**
 * Official German & Munich domains allowed for live web-search verification.
 * OpenAI's webSearch tool automatically permits subdomains of listed domains
 * (e.g. stadt.muenchen.de is covered by muenchen.de).
 */
export const ALLOWLISTED_OFFICIAL_DOMAINS: string[] = [
  "muenchen.de",
  "bayern.de",
  "bamf.de",
  "make-it-in-germany.com",
  "auswaertiges-amt.de",
  "service.bund.de",
  "gesetze-im-internet.de",
  "arbeitsagentur.de",
  "daad.de",
  "tum.de",
  "lmu.de",
  "hm.edu",
  "studierendenwerk-muenchen-oberbayern.de",
  "mvv-muenchen.de",
  "mvg.de",
  "rundfunkbeitrag.de",
  "tk.de",
  "aok.de",
  "barmer.de",
  "kvb.de",
];

/**
 * OpenAI native Responses API web search tool restricted strictly to official
 * German and Munich domains, anchored geographically to Munich, Bavaria.
 */
export function createOfficialWebSearchTool() {
  return openai.tools.webSearch({
    searchContextSize: "low",
    filters: {
      allowedDomains: ALLOWLISTED_OFFICIAL_DOMAINS,
    },
    userLocation: {
      type: "approximate",
      country: "DE",
      city: "Munich",
      region: "Bavaria",
    },
  });
}
