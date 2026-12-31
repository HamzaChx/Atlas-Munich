/**
 * Rate limiter for our API routes.
 *
 * The routes that cost money at the model provider use the distributed
 * version: Upstash Redis REST when `UPSTASH_REDIS_REST_URL` and
 * `UPSTASH_REDIS_REST_TOKEN` are set (shared state across all Vercel
 * instances), and otherwise the in-memory, per-instance limiter below, which
 * catches the common case of a single client hammering an endpoint.
 */

/**
 * One allowance per route, so searching never uses up someone's chat turns.
 * Search is generous because the box asks again after every typing pause, and
 * a whole student residence can share one address.
 */
const LIMITS = {
  plans: { windowMs: 10 * 60 * 1000, max: 20 },
  chat: { windowMs: 10 * 60 * 1000, max: 20 },
  directions: { windowMs: 60 * 1000, max: 30 },
  search: { windowMs: 60 * 1000, max: 120 },
  transcribe: { windowMs: 10 * 60 * 1000, max: 20 },
  feedback: { windowMs: 10 * 60 * 1000, max: 20 },
} as const;

export type RateLimitedRoute = keyof typeof LIMITS;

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
  /** Whole seconds until the window resets, never below 1. */
  retryAfterSeconds: number;
}

export function checkRateLimit(route: RateLimitedRoute, identifier: string): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const { windowMs, max } = LIMITS[route];
  const key = `${route}:${identifier}`;
  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(key, bucket);
  }

  const allowed = bucket.count < max;
  if (allowed) bucket.count += 1;
  return {
    allowed,
    remaining: max - bucket.count,
    retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

/**
 * Distributed fixed-window rate limiter backed by Upstash Redis REST API.
 * Falls back cleanly to in-memory `checkRateLimit` when Upstash env vars are
 * absent or if Redis encounters a transient network error.
 */
export async function checkRateLimitDistributed(
  route: RateLimitedRoute,
  identifier: string
): Promise<RateLimitResult> {
  const { windowMs, max } = LIMITS[route];
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return checkRateLimit(route, identifier);
  }

  const key = `atlas:rl:${route}:${identifier}`;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, windowMs, "NX"],
        ["PTTL", key],
      ]),
      signal: AbortSignal.timeout(1500),
    });

    if (!res.ok) {
      return checkRateLimit(route, identifier);
    }

    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const ttlMs = Number(data?.[2]?.result ?? windowMs);

    return {
      allowed: count <= max,
      remaining: Math.max(0, max - count),
      retryAfterSeconds: Math.max(1, Math.ceil((ttlMs > 0 ? ttlMs : windowMs) / 1000)),
    };
  } catch {
    return checkRateLimit(route, identifier);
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
