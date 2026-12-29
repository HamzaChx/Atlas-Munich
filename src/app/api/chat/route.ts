import { NextRequest, NextResponse } from "next/server";
import type { ModelMessage } from "ai";
import {
  ALLOWED_DOCUMENT_MIME_TYPES,
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_ATTACHMENTS_PER_TURN,
  MAX_TOTAL_ATTACHMENT_BYTES,
  validateAndBuildAttachmentParts,
} from "@/chatbot/attachments";
import { hasModelCredentials, MODEL_IDS } from "@/chatbot/models";
import { orchestrateChatResponse } from "@/chatbot/orchestrator";
import { PROMPT_VERSION } from "@/chatbot/prompt-builder";
import { CHATBOT_CONFIG } from "@/chatbot/types";
import { parseChatRequest } from "@/chatbot/validate-request";
import { logFailure } from "@/lib/log-failure";
import { checkRateLimitDistributed, getClientIdentifier } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const rateLimit = await checkRateLimitDistributed("chat", getClientIdentifier(request.headers));
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please slow down." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = parseChatRequest(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const { messages, attachments, ...context } = parsed.request;
  const files = validateAndBuildAttachmentParts(attachments);
  if (!files.ok) return NextResponse.json({ error: files.error }, { status: files.status });

  if (!hasModelCredentials()) {
    return NextResponse.json({ error: "No model API key configured" }, { status: 503 });
  }

  // Real role-separated turns rather than one flattened transcript: the model
  // keeps track of who said what, and a user cannot fake an "Assistant:" line.
  // The files belong to the question that was just asked, which is always last.
  const conversation: ModelMessage[] = [...messages];
  if (files.parts.length > 0) {
    conversation[conversation.length - 1] = {
      role: "user",
      content: [{ type: "text", text: messages[messages.length - 1].content }, ...files.parts],
    };
  }

  try {
    return await orchestrateChatResponse({
      ...context,
      conversation,
      attachmentMediaTypes: files.mediaTypes,
      abortSignal: request.signal,
    });
  } catch (error) {
    logFailure("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

/** Health check: whether chat can answer at all, without spending a request. */
export async function GET() {
  const ready = hasModelCredentials();
  return NextResponse.json(
    {
      status: ready ? "ok" : "unconfigured",
      promptVersion: PROMPT_VERSION,
      models: MODEL_IDS,
      multimodal: {
        images: ALLOWED_IMAGE_MIME_TYPES,
        documents: ALLOWED_DOCUMENT_MIME_TYPES,
        maxAttachments: MAX_ATTACHMENTS_PER_TURN,
        maxTotalBytes: MAX_TOTAL_ATTACHMENT_BYTES,
        audioTranscribeEndpoint: "/api/ask/transcribe",
      },
      chatbots: Object.keys(CHATBOT_CONFIG),
    },
    { status: ready ? 200 : 503, headers: { "Cache-Control": "no-store" } }
  );
}
