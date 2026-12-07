import { NextResponse } from "next/server";
import { profile } from "@/content/profile";
import { validateContact } from "@/lib/contact";
import { log } from "@/lib/log";
import { RateLimiter, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10_000;
// 5 messages per 10 minutes per IP (best effort per instance, see lib/rate-limit.ts)
const limiter = new RateLimiter(5, 10 * 60 * 1000);

function json(
  body: Record<string, unknown>,
  status = 200,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

/** Blocks cross-site form posts: if a browser sends Origin, it must match our own host. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; still rate limited and validated
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);

  if (!isSameOrigin(request)) {
    log("warn", "contact.blocked_origin", { ip });
    return json({ ok: false, message: "Request origin not allowed." }, 403);
  }

  const rate = limiter.check(ip);
  if (!rate.allowed) {
    log("warn", "contact.rate_limited", { ip });
    return json(
      {
        ok: false,
        message: `Too many messages. Please try again in ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s) or email directly.`,
      },
      429,
      { "Retry-After": String(rate.retryAfterSeconds) }
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return json({ ok: false, message: "Message is too large." }, 413);
    }
    raw = JSON.parse(text);
  } catch {
    return json({ ok: false, message: "Invalid request body." }, 400);
  }

  const result = validateContact(raw);
  if (!result.ok) {
    return json({ ok: false, message: result.error }, 400);
  }

  // Bots that fill the hidden field get a fake success and nothing is sent.
  if (result.honeypot) {
    log("info", "contact.honeypot", { ip });
    return json({ ok: true, mode: "sent" });
  }

  const { topic, name, email, message } = result.data;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    log("info", "contact.fallback_no_key");
    return json({
      ok: true,
      mode: "fallback",
      message:
        "Email delivery is not configured on this deployment yet. Use the prefilled email button to send directly.",
    });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [process.env.RESEND_TO_EMAIL || profile.email],
        reply_to: email,
        subject: `[Portfolio] ${topic} from ${name}`,
        text: `Topic: ${topic}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      log("error", "contact.provider_rejected", { status: res.status });
      return json({
        ok: true,
        mode: "fallback",
        message:
          "The mail provider could not deliver right now. Your prefilled email is ready below.",
      });
    }

    log("info", "contact.sent", { topic });
    return json({ ok: true, mode: "sent" });
  } catch (error) {
    log("error", "contact.provider_unreachable", {
      reason: error instanceof Error ? error.name : "unknown",
    });
    return json({
      ok: true,
      mode: "fallback",
      message:
        "Could not reach the mail service right now. Your prefilled email is ready below.",
    });
  }
}

export function GET() {
  return json({ ok: false, message: "Method not allowed." }, 405, {
    Allow: "POST",
  });
}
