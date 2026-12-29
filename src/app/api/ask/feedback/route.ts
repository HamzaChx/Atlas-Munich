// ============================================
// Atlas Munich – Privacy-safe Ask feedback endpoint
//
// Lets users flag an inaccurate answer using only its `x-atlas-trace-id`
// (never transmits or stores user chat prose). Captured automatically by
// Vercel Log Drains / Axiom for prompt & guide improvements.
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { checkRateLimitDistributed, getClientIdentifier } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const clientId = getClientIdentifier(request.headers);
    const rl = await checkRateLimitDistributed(`feedback:${clientId}`);
    if (!rl.allowed) {
      return NextResponse.json({ error: "Too many feedback submissions." }, { status: 429 });
    }

    const body = (await request.json()) as {
      traceId?: unknown;
      rating?: unknown;
      reason?: unknown;
    };

    const traceId = typeof body.traceId === "string" ? body.traceId.trim().slice(0, 40) : "";
    const rating = body.rating === "up" || body.rating === "down" ? body.rating : "down";
    const reason =
      typeof body.reason === "string" ? body.reason.trim().slice(0, 120) : "inaccurate";

    if (!traceId || !/^tr_[a-f0-9]{6,24}$/i.test(traceId)) {
      return NextResponse.json({ error: "Valid traceId is required." }, { status: 400 });
    }

    console.log(
      JSON.stringify({
        type: "atlas_ask_feedback",
        timestamp: new Date().toISOString(),
        traceId,
        rating,
        reason,
      })
    );

    return NextResponse.json({ ok: true, traceId });
  } catch {
    return NextResponse.json({ error: "Invalid feedback payload." }, { status: 400 });
  }
}
