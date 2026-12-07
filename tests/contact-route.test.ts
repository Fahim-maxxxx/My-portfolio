import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const body = {
  topic: "Collaboration",
  name: "Grace Hopper",
  email: "grace@example.com",
  message: "Interested in collaborating on an accessibility project.",
};

function req(payload: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "localhost:3000",
      "x-forwarded-for": headers["x-forwarded-for"] ?? "9.9.9.9",
      ...headers,
    },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

async function loadRoute() {
  vi.resetModules(); // fresh in-memory rate limiter per test
  return import("@/app/api/contact/route");
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    delete process.env.RESEND_API_KEY;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("returns fallback mode when no Resend key is configured", async () => {
    const { POST } = await loadRoute();
    const res = await POST(req(body));
    const json = await res.json();
    expect(res.status).toBe(200);
    expect(json.mode).toBe("fallback");
  });

  it("rejects malformed JSON with 400", async () => {
    const { POST } = await loadRoute();
    const res = await POST(req("{not json"));
    expect(res.status).toBe(400);
  });

  it("rejects invalid fields with 400", async () => {
    const { POST } = await loadRoute();
    const res = await POST(req({ ...body, email: "nope" }));
    expect(res.status).toBe(400);
  });

  it("rejects oversized bodies with 413", async () => {
    const { POST } = await loadRoute();
    const res = await POST(req({ ...body, message: "x".repeat(20_000) }));
    expect(res.status).toBe(413);
  });

  it("rejects cross-origin browser posts with 403", async () => {
    const { POST } = await loadRoute();
    const res = await POST(req(body, { origin: "https://evil.example" }));
    expect(res.status).toBe(403);
  });

  it("accepts same-origin posts", async () => {
    const { POST } = await loadRoute();
    const res = await POST(req(body, { origin: "http://localhost:3000" }));
    expect(res.status).toBe(200);
  });

  it("rate limits after 5 requests from one IP and sets Retry-After", async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 5; i++) {
      expect((await POST(req(body))).status).toBe(200);
    }
    const blocked = await POST(req(body));
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("retry-after"))).toBeGreaterThan(0);
    // a different IP is unaffected
    const other = await POST(req(body, { "x-forwarded-for": "8.8.8.8" }));
    expect(other.status).toBe(200);
  });

  it("silently drops honeypot submissions without calling the mail provider", async () => {
    process.env.RESEND_API_KEY = "re_test";
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { POST } = await loadRoute();
    const res = await POST(req({ ...body, website: "bot" }));
    expect((await res.json()).mode).toBe("sent");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends via Resend with sanitized, injection-free headers", async () => {
    process.env.RESEND_API_KEY = "re_test";
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const { POST } = await loadRoute();
    const res = await POST(
      req({ ...body, name: "Eve\r\nBcc: victim@example.com" })
    );
    expect((await res.json()).mode).toBe("sent");
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(sent.subject).not.toMatch(/[\r\n]/);
    expect(sent.reply_to).toBe("grace@example.com");
  });

  it("falls back (never throws) when the provider fails", async () => {
    process.env.RESEND_API_KEY = "re_test";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    const { POST } = await loadRoute();
    const res = await POST(req(body));
    expect(res.status).toBe(200);
    expect((await res.json()).mode).toBe("fallback");
  });

  it("does not leak the API key in any response", async () => {
    process.env.RESEND_API_KEY = "re_secret_value";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 500 })));
    const { POST } = await loadRoute();
    const res = await POST(req(body));
    expect(JSON.stringify(await res.json())).not.toContain("re_secret_value");
  });

  it("GET is not allowed", async () => {
    const { GET } = await loadRoute();
    expect(GET().status).toBe(405);
  });
});
