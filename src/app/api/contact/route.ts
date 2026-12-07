import { NextResponse } from "next/server";
import { profile } from "@/content/profile";

interface ContactPayload {
  topic?: string;
  name?: string;
  email?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const topic = (body.topic || "Portfolio inquiry").trim().slice(0, 120);
  const name = (body.name || "").trim().slice(0, 120);
  const email = (body.email || "").trim().slice(0, 180);
  const message = (body.message || "").trim().slice(0, 4000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid name, email and message." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      ok: true,
      mode: "fallback",
      message:
        "Email delivery via Resend is not configured on this deployment yet. Use the prefilled email button below to send directly.",
    });
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const toAddress = process.env.RESEND_TO_EMAIL || profile.email;

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toAddress],
        reply_to: email,
        subject: `[Portfolio] ${topic} — ${name}`,
        text: `Topic: ${topic}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json({
        ok: true,
        mode: "fallback",
        message:
          "The mail provider declined the request right now. Your prefilled email is ready below.",
      });
    }

    return NextResponse.json({ ok: true, mode: "sent" });
  } catch {
    return NextResponse.json({
      ok: true,
      mode: "fallback",
      message:
        "Could not reach the mail service right now. Your prefilled email is ready below.",
    });
  }
}
