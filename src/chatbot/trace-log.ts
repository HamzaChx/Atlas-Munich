// ============================================
// Atlas Munich Chatbot – Privacy-safe structured trace logging
//
// Emits single-line JSON logs for Vercel Log Drains / Axiom / Datadog.
// Never records raw user queries, answers, or PII — only request metadata,
// model tier, prompt version, retrieved document hashes, tool names, and
// official web domains cited.
// ============================================

import { randomBytes } from "node:crypto";
import type { ModelTier } from "./models";
import type { ChatbotType } from "./types";

export type GroundingMode = "internal" | "internal+web" | "web-only" | "low-confidence";

export interface TraceRetrievedDoc {
  docId: string;
  slug: string;
  lastVerified: string;
  contentHash: string;
  score: number;
}

export interface AskTraceEvent {
  traceId: string;
  promptVersion: string;
  persona: ChatbotType;
  model: string;
  tier: ModelTier;
  provider: "vercel-ai-gateway" | "openai-direct";
  detectedLanguage: string;
  detectedScript: "latin" | "arabic";
  intent: string;
  highStakes: boolean;
  groundingMode: GroundingMode;
  webSearchEnabled: boolean;
  hasAttachments: boolean;
  attachmentMediaTypes: string[];
  retrievedDocs: TraceRetrievedDoc[];
  toolNames: string[];
  webSourceDomains: string[];
  inputTokens?: number;
  outputTokens?: number;
  latencyMs: number;
  fallbackUsed: boolean;
}

export function generateTraceId(): string {
  return `tr_${randomBytes(6).toString("hex")}`;
}

export function logAskTrace(event: AskTraceEvent): void {
  console.log(
    JSON.stringify({
      type: "atlas_ask_trace",
      timestamp: new Date().toISOString(),
      ...event,
    })
  );
}

/** Extracts deduplicated hostnames from URLs for privacy-safe source telemetry. */
export function extractDomains(urls: Array<string | undefined>): string[] {
  const domains = new Set<string>();
  for (const raw of urls) {
    if (!raw) continue;
    try {
      domains.add(new URL(raw).hostname.replace(/^www\./, ""));
    } catch {
      // Ignore malformed URLs
    }
  }
  return Array.from(domains);
}
