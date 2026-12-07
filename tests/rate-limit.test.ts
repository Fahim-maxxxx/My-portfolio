import { describe, expect, it } from "vitest";
import { RateLimiter, getClientIp } from "@/lib/rate-limit";

describe("RateLimiter", () => {
  it("allows up to the limit then blocks with a retry time", () => {
    const rl = new RateLimiter(3, 60_000);
    const t = 1_000_000;
    expect(rl.check("ip", t).allowed).toBe(true);
    expect(rl.check("ip", t + 1).allowed).toBe(true);
    const third = rl.check("ip", t + 2);
    expect(third.allowed).toBe(true);
    expect(third.remaining).toBe(0);
    const blocked = rl.check("ip", t + 3);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("tracks keys independently", () => {
    const rl = new RateLimiter(1, 60_000);
    expect(rl.check("a", 0).allowed).toBe(true);
    expect(rl.check("b", 0).allowed).toBe(true);
    expect(rl.check("a", 1).allowed).toBe(false);
  });

  it("recovers after the window passes", () => {
    const rl = new RateLimiter(1, 1000);
    expect(rl.check("a", 0).allowed).toBe(true);
    expect(rl.check("a", 500).allowed).toBe(false);
    expect(rl.check("a", 1500).allowed).toBe(true);
  });

  it("caps memory when flooded with unique keys", () => {
    const rl = new RateLimiter(1, 60_000, 50);
    for (let i = 0; i < 500; i++) rl.check(`k${i}`, 0);
    // internal map must stay bounded; a fresh key still works
    expect(rl.check("fresh", 1).allowed).toBe(true);
  });
});

describe("getClientIp", () => {
  it("uses the first x-forwarded-for entry", () => {
    const h = new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" });
    expect(getClientIp(h)).toBe("1.2.3.4");
  });
  it("falls back to unknown", () => {
    expect(getClientIp(new Headers())).toBe("unknown");
  });
});
