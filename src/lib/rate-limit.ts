/**
 * In-memory, per-instance rate limiter for our API routes.
 *
 * Fluid Compute reuses warm instances across requests, so this catches the
 * common case (a script or a single abusive client hammering an endpoint)
 * without provisioning external infra. It does not coordinate across
 * concurrent instances under heavy scale-out: if traffic grows enough for
 * that to matter, replace this with Upstash Ratelimit or a Vercel Firewall
 * rate-limit rule, both of which share state across instances.
 */

/**
 * One allowance per route, so searching never uses up someone's chat turns.
 * Search is generous because the box asks again after every typing pause, and
 * a whole student residence can share one address.
 */
const LIMITS = {
  chat: { windowMs: 10 * 60 * 1000, max: 20 },
  directions: { windowMs: 60 * 1000, max: 30 },
  search: { windowMs: 60 * 1000, max: 120 },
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

/** Best-effort client identifier from proxy headers (Vercel sets x-forwarded-for). */
export function getClientIdentifier(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
