// ============================================
// Atlas Munich – Voice note transcription route
//
// Transcribes short audio notes (including Moroccan Darija, Arabic, French,
// German, and English) into text that the client can send to /api/ask.
// Never persists or logs audio bytes or transcript content.
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { experimental_transcribe as transcribe } from "ai";
import { openai } from "@ai-sdk/openai";
import { checkRateLimitDistributed, getClientIdentifier } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

const ALLOWED_AUDIO_MIME_PREFIXES = [
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/m4a",
  "audio/x-m4a",
];

/** Cap below Vercel's 4.5 MB serverless body ceiling. */
const MAX_AUDIO_BYTES = 3.5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    const clientId = getClientIdentifier(request.headers);
    const rateLimit = await checkRateLimitDistributed(`transcribe:${clientId}`);
    if (!rateLimit.allowed) {
      const retryAfterSeconds = Math.max(1, Math.ceil((rateLimit.resetAt - Date.now()) / 1000));
      return NextResponse.json(
        { error: "Too many transcription requests. Please slow down." },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSeconds),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is required for audio transcription." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const audioField = formData.get("audio");

    if (!(audioField instanceof File)) {
      return NextResponse.json(
        { error: "Missing 'audio' file field in multipart form data." },
        { status: 400 }
      );
    }

    if (audioField.size === 0) {
      return NextResponse.json({ error: "Audio file is empty." }, { status: 400 });
    }

    if (audioField.size > MAX_AUDIO_BYTES) {
      return NextResponse.json(
        { error: "Audio file exceeds the 3.5 MB size limit." },
        { status: 413 }
      );
    }

    const mediaType = (audioField.type || "").toLowerCase();
    const isAllowed = ALLOWED_AUDIO_MIME_PREFIXES.some((prefix) => mediaType.startsWith(prefix));
    if (mediaType && !isAllowed) {
      return NextResponse.json(
        { error: `Unsupported audio format (${mediaType}).` },
        { status: 400 }
      );
    }

    const audioBytes = new Uint8Array(await audioField.arrayBuffer());
    const modelId = process.env.ATLAS_MODEL_TRANSCRIBE || "gpt-4o-mini-transcribe";

    const result = await transcribe({
      model: openai.transcription(modelId),
      audio: audioBytes,
      abortSignal: request.signal,
    });

    return NextResponse.json({
      text: result.text.trim(),
      language: result.language ?? null,
      durationInSeconds: result.durationInSeconds ?? null,
    });
  } catch (error) {
    console.error("Audio transcription error:", error);
    return NextResponse.json({ error: "Failed to transcribe audio." }, { status: 500 });
  }
}
