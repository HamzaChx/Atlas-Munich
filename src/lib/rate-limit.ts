/**
 * Rate limiter for the chat / ask API endpoints.
 *
 * Uses distributed Upstash Redis REST when `UPSTASH_REDIS_REST_URL` and
 * `UPSTASH_REDIS_REST_TOKEN` are configured (shared state across all Vercel
 * serverless instances), and falls back automatically to an in-memory
 * per-instance limiter for local dev or Fluid Compute without Redis.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

// Bound memory growth: sweep expired buckets every so often instead of on
// every request.
const SWEEP_INTERVAL_MS = 5 * 60 * 1000;
let lastSweep = Date.now();

function sweep(now: number) {
  if (now - lastSweep < SWEEP_INTERVAL_MS) return;
  lastSweep = now;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export function checkRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const existing = buckets.get(identifier);

  if (!existing || existing.resetAt <= now) {
    const resetAt = now + WINDOW_MS;
    buckets.set(identifier, { count: 1, resetAt });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1, resetAt };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - existing.count,
    resetAt: existing.resetAt,
  };
}

/**
 * Distributed fixed-window rate limiter backed by Upstash Redis REST API.
 * Falls back cleanly to in-memory `checkRateLimit` when Upstash env vars are
 * absent or if Redis encounters a transient network error.
 */
export async function checkRateLimitDistributed(identifier: string): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return checkRateLimit(identifier);
  }

  const key = `atlas:rl:ask:${identifier}`;
  const now = Date.now();

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, WINDOW_MS, "NX"],
        ["PTTL", key],
      ]),
      signal: AbortSignal.timeout(1500),
    });

    if (!res.ok) {
      return checkRateLimit(identifier);
    }

    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const ttlMs = Number(data?.[2]?.result ?? WINDOW_MS);
    const resetAt = now + (ttlMs > 0 ? ttlMs : WINDOW_MS);

    if (count > MAX_REQUESTS_PER_WINDOW) {
      return { allowed: false, remaining: 0, resetAt };
    }

    return {
      allowed: true,
      remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - count),
      resetAt,
    };
  } catch {
    return checkRateLimit(identifier);
  }
}

/** Best-effort client identifier from proxy headers (Vercel sets x-forwarded-for). */
export function getClientIdentifier(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
