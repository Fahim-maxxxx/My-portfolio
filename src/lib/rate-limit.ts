/**
 * Small in-memory sliding-window rate limiter.
 *
 * Limits: best-effort per server instance. On serverless platforms each instance has its own memory,
 * so this stops casual spam and bursts but is not a hard global limit. For a hard limit,
 * back it with a shared store (Upstash Redis) or enable Vercel WAF rate limiting.
 */
interface Bucket {
  hits: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export class RateLimiter {
  private readonly buckets = new Map<string, Bucket>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly maxKeys = 5000
  ) {}

  check(key: string, now: number = Date.now()): RateLimitResult {
    const windowStart = now - this.windowMs;
    const bucket = this.buckets.get(key) ?? { hits: [] };
    bucket.hits = bucket.hits.filter((t) => t > windowStart);

    if (bucket.hits.length >= this.limit) {
      const oldest = bucket.hits[0];
      this.buckets.set(key, bucket);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((oldest + this.windowMs - now) / 1000)
        ),
      };
    }

    bucket.hits.push(now);
    this.buckets.set(key, bucket);
    this.prune(windowStart);

    return {
      allowed: true,
      remaining: this.limit - bucket.hits.length,
      retryAfterSeconds: 0,
    };
  }

  private prune(windowStart: number) {
    if (this.buckets.size <= this.maxKeys) return;
    for (const [key, bucket] of this.buckets) {
      if (bucket.hits.every((t) => t <= windowStart)) this.buckets.delete(key);
    }
    // Hard cap: drop oldest keys if still too large (memory safety against key flooding)
    while (this.buckets.size > this.maxKeys) {
      const first = this.buckets.keys().next().value;
      if (first === undefined) break;
      this.buckets.delete(first);
    }
  }
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64) || "unknown";
  return headers.get("x-real-ip")?.slice(0, 64) || "unknown";
}
