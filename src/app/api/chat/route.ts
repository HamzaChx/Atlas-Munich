import { NextRequest, NextResponse } from "next/server";
import type { ModelMessage } from "ai";
import { ChatRequest } from "@/chatbot/types";
import { checkRateLimitDistributed, getClientIdentifier } from "@/lib/rate-limit";
import { hasModelCredentials, MODEL_IDS } from "@/chatbot/models";
import { orchestrateChatResponse } from "@/chatbot/orchestrator";
import { PROMPT_VERSION } from "@/chatbot/prompt-builder";
import {
  ALLOWED_DOCUMENT_MIME_TYPES,
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_ATTACHMENTS_PER_TURN,
  MAX_TOTAL_ATTACHMENT_BYTES,
  validateAndBuildAttachmentParts,
} from "@/chatbot/attachments";

export const runtime = "nodejs";
export const maxDuration = 30;

/** How many turns of history to carry. Older turns rarely change the answer. */
const MAX_HISTORY_MESSAGES = 20;
/** Guard against a pasted contract or listing blowing up the context. */
const MAX_MESSAGE_CHARS = 8000;
/** Reject oversized payloads before we even slice/filter them. */
const MAX_INCOMING_MESSAGES = 100;

export async function POST(request: NextRequest) {
  try {
    const clientId = getClientIdentifier(request.headers);
    const rateLimit = await checkRateLimitDistributed(clientId);
    if (!rateLimit.allowed) {
      const retryAfterSeconds = Math.max(1, Math.ceil((rateLimit.resetAt - Date.now()) / 1000));
      return NextResponse.json(
        { error: "Too many requests. Please slow down." },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSeconds),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    const body: ChatRequest = await request.json();
    const {
      messages,
      chatbotType,
      locale,
      currentPath,
      declinedHandoffs,
      userLocation,
      attachments,
    } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    if (messages.length > MAX_INCOMING_MESSAGES) {
      return NextResponse.json({ error: "Too many messages in request" }, { status: 400 });
    }

    if (!chatbotType) {
      return NextResponse.json({ error: "Chatbot type is required" }, { status: 400 });
    }

    if (!hasModelCredentials()) {
      return NextResponse.json(
        { error: "Model credentials not configured (set AI_GATEWAY_API_KEY or OPENAI_API_KEY)" },
        { status: 500 }
      );
    }

    const validatedAttachments = validateAndBuildAttachmentParts(attachments);
    if (!validatedAttachments.ok) {
      return NextResponse.json(
        { error: validatedAttachments.error },
        { status: validatedAttachments.status }
      );
    }

    // Real role-separated turns rather than one flattened transcript: the model
    // keeps track of who said what, and a user cannot fake an "Assistant:" line.
    const conversation: ModelMessage[] = messages
      .slice(-MAX_HISTORY_MESSAGES)
      .filter((msg) => typeof msg.content === "string" && msg.content.trim() !== "")
      .map((msg) => ({
        role: msg.role === "assistant" ? "assistant" : "user",
        content: msg.content.slice(0, MAX_MESSAGE_CHARS),
      }));

    // Attach validated images/PDFs to the latest user turn (or create one for
    // attachment-only turns such as uploading a photo of a German letter).
    if (validatedAttachments.parts.length > 0) {
      const lastUserIdx = [...conversation].map((m) => m.role).lastIndexOf("user");

      if (lastUserIdx !== -1) {
        const existingText =
          typeof conversation[lastUserIdx].content === "string"
            ? conversation[lastUserIdx].content
            : "";
        conversation[lastUserIdx] = {
          role: "user",
          content: [
            {
              type: "text",
              text: existingText || "Explain this document and tell me what I need to do.",
            },
            ...validatedAttachments.parts,
          ],
        };
      } else {
        conversation.push({
          role: "user",
          content: [
            { type: "text", text: "Explain this document and tell me what I need to do." },
            ...validatedAttachments.parts,
          ],
        });
      }
    }

    if (conversation.length === 0) {
      return NextResponse.json({ error: "No usable messages" }, { status: 400 });
    }

    return await orchestrateChatResponse({
      conversation,
      chatbotType,
      locale: locale || "en",
      currentPath: currentPath || "/",
      declinedHandoffs,
      userLocation,
      attachmentMediaTypes: validatedAttachments.mediaTypes,
      abortSignal: request.signal,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Health check
export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Atlas Munich Ask Orchestration API",
    promptVersion: PROMPT_VERSION,
    models: MODEL_IDS,
    multimodal: {
      images: ALLOWED_IMAGE_MIME_TYPES,
      documents: ALLOWED_DOCUMENT_MIME_TYPES,
      maxAttachments: MAX_ATTACHMENTS_PER_TURN,
      maxTotalBytes: MAX_TOTAL_ATTACHMENT_BYTES,
      audioTranscribeEndpoint: "/api/ask/transcribe",
    },
    chatbots: ["zellija", "riad", "dalilah", "ilham", "loubna", "hamid", "jmila", "hamza"],
  });
}
