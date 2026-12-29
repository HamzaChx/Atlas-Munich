import { NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { APICallError, RetryError, streamText, stepCountIs } from "ai";
import { buildSystemPrompt } from "@/chatbot/prompt-builder";
import { toolsForChatbot } from "@/chatbot/tools";
import { parseChatRequest } from "@/chatbot/validate-request";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";

/**
 * A turn may search, show a card and then write: three steps, plus one spare
 * for a second search. Every step is a model call, so the number is also a
 * ceiling on what one question can cost.
 */
const MAX_STEPS = 4;

/**
 * The SDK's errors carry the whole request, conversation included, and its
 * default is to print them. The privacy policy says conversations are not
 * stored, and a log is storage, so only what went wrong is written down.
 */
function logFailure(error: unknown) {
  const cause = RetryError.isInstance(error) ? error.lastError : error;
  console.error("Chat API error:", {
    name: cause instanceof Error ? cause.name : typeof cause,
    status: APICallError.isInstance(cause) ? cause.statusCode : undefined,
    message: cause instanceof Error ? cause.message : undefined,
  });
}

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit("chat", getClientIdentifier(request.headers));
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

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 503 });
  }

  const { messages, chatbotType, locale, currentPath, declinedHandoffs, userLocation } =
    parsed.request;

  try {
    const result = streamText({
      model: openai("gpt-6-luna"),
      system: buildSystemPrompt(chatbotType, locale, currentPath, declinedHandoffs),
      // Real role-separated turns rather than one flattened transcript: the
      // model keeps track of who said what, and a user cannot fake an
      // "Assistant:" line.
      messages,
      maxOutputTokens: 8192,
      abortSignal: request.signal,
      onError: ({ error }) => logFailure(error),
      tools: toolsForChatbot(chatbotType, locale, userLocation),
      stopWhen: stepCountIs(MAX_STEPS),
      providerOptions: {
        openai: { reasoningEffort: "low" },
      },
    });

    // Structured UI-message stream: text deltas plus typed tool-call/result
    // parts, so the client can render a real map or handoff card instead of
    // parsing them back out of a wall of text.
    return result.toUIMessageStreamResponse();
  } catch (error) {
    logFailure(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

/** Health check: whether chat can answer at all, without spending a request. */
export async function GET() {
  const ready = Boolean(process.env.OPENAI_API_KEY);
  return NextResponse.json(
    { status: ready ? "ok" : "unconfigured" },
    { status: ready ? 200 : 503, headers: { "Cache-Control": "no-store" } }
  );
}
