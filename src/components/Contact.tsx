"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Code2, ExternalLink, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [topic, setTopic] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, must stay empty
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    sent: boolean;
    fallbackMailto?: string;
    notice?: string;
  } | null>(null);

  const buildMailto = () => {
    const subject = encodeURIComponent(
      `${topic || "Portfolio inquiry"} — from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Fahim,\n\nTopic: ${topic}\nName: ${name}\nEmail: ${email}\n\n${message}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const goNextFromTopic = () => {
    if (!topic) {
      setError("Choose one option so I know how to prepare.");
      return;
    }
    setError("");
    setStep(1);
  };

  const goNextFromIdentity = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!emailValid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 8) {
      setError("Please add a short note with a few details.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "sent" | "fallback";
        message?: string;
      };

      if (res.ok && data.mode === "sent") {
        setResult({ sent: true });
      } else {
        setResult({
          sent: false,
          fallbackMailto: buildMailto(),
          notice:
            data.message ||
            "Direct mail delivery is not configured on this server yet, so your message is ready to open in your email client.",
        });
      }
    } catch {
      setResult({
        sent: false,
        fallbackMailto: buildMailto(),
        notice:
          "Could not reach the mail endpoint right now. Your message is prefilled below so you can send it in one click.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(0);
    setTopic("");
    setName("");
    setEmail("");
    setMessage("");
    setError("");
    setResult(null);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad"
    >
      <div className="wrap">
        <Reveal>
          <div
            className="raised relative overflow-hidden p-7 sm:p-11"
            style={{ borderRadius: "38px" }}
          >
            {/* Faded, masked right-side portrait background at 22% opacity */}
            <div
              aria-hidden="true"
              className="contact-portrait-mask pointer-events-none absolute top-0 right-0 bottom-0 w-full md:w-[46%]"
            >
              <Image
                src={profile.portrait.src}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 500px"
                placeholder="blur"
                blurDataURL={profile.portrait.blurDataURL}
                className="object-cover"
                style={{ objectPosition: "58% 14%" }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div>
                <h2
                  id="contact-heading"
                  className="mb-3"
                  style={{ fontSize: "clamp(28px, 3.8vw, 40px)" }}
                >
                  {profile.contact.heading}
                </h2>
                <p className="mb-7 max-w-[38ch] text-[var(--mu)]">
                  {profile.contact.lead}
                </p>

                <div className="flex flex-wrap gap-3.5">
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn !px-6 !py-3 !text-[15px]"
                  >
                    <ExternalLink
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn !px-6 !py-3 !text-[15px]"
                  >
                    <Code2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="neu-btn !px-6 !py-3 !text-[15px]"
                  >
                    <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Email directly</span>
                  </a>
                </div>
              </div>

              <div>
                {result ? (
                  <div
                    className="pressed grid gap-4 rounded-[26px] p-6 sm:p-7"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={24}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--acT)]"
                      />
                      <h3 className="text-[22px]">
                        {result.sent
                          ? "Message received"
                          : "Ready in your mail app"}
                      </h3>
                    </div>

                    <p className="text-[15px] text-[var(--mu)]">
                      {result.sent
                        ? `Thanks, ${name}. I typically reply ${profile.replyWindow}.`
                        : `${result.notice} Once sent, I typically reply ${profile.replyWindow}.`}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-3">
                      {result.fallbackMailto ? (
                        <a
                          href={result.fallbackMailto}
                          className="neu-btn neu-btn-primary !px-6 !py-3 !text-[15px]"
                        >
                          <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                          <span>Open prefilled email</span>
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={resetForm}
                        className="neu-btn !px-6 !py-3 !text-[15px]"
                      >
                        Send another note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                    {/* 3-step pressed progress bars */}
                    <div
                      className="flex gap-2"
                      aria-label={`Step ${step + 1} of 3`}
                    >
                      {[0, 1, 2].map((idx) => {
                        const filled = idx <= step;
                        return (
                          <span
                            key={idx}
                            className={`h-1.5 flex-1 rounded-full transition-all ${
                              filled ? "" : "pressed"
                            }`}
                            style={
                              filled
                                ? {
                                    background:
                                      "linear-gradient(90deg, var(--g1), var(--g2))",
                                  }
                                : undefined
                            }
                          />
                        );
                      })}
                    </div>

                    {step === 0 ? (
                      <div className="grid gap-4">
                        <p className="font-display text-[20px] font-extrabold">
                          What do you need?
                        </p>
                        <div
                          className="flex flex-wrap gap-3"
                          role="group"
                          aria-label="Inquiry topic"
                        >
                          {profile.contact.topics.map((opt) => {
                            const selected = topic === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => {
                                  setTopic(opt);
                                  setError("");
                                }}
                                className={`cursor-pointer rounded-full px-5 py-3 text-[15px] transition-all ${
                                  selected
                                    ? "pressed font-bold text-[var(--acT)]"
                                    : "raised-s font-medium text-[var(--tx)] hover:text-[var(--acT)]"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={goNextFromTopic}
                            className="neu-btn neu-btn-primary"
                          >
                            Continue
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {step === 1 ? (
                      <div className="grid gap-4">
                        <p className="font-display text-[20px] font-extrabold">
                          Where can I reach you?
                        </p>
                        <div>
                          <label htmlFor="contact-name" className="sr-only">
                            Your name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (error) setError("");
                            }}
                            className="neu-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="sr-only">
                            Your email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            autoComplete="email"
                            placeholder="Your email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (error) setError("");
                            }}
                            className="neu-input"
                          />
                        </div>
                        <div className="flex flex-wrap gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setError("");
                              setStep(0);
                            }}
                            className="neu-btn"
                          >
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={goNextFromIdentity}
                            className="neu-btn neu-btn-primary"
                          >
                            Continue
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {step === 2 ? (
                      <div className="grid gap-4">
                        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it */}
                        <div
                          aria-hidden="true"
                          style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}
                        >
                          <label htmlFor="contact-website">Leave this field empty</label>
                          <input
                            id="contact-website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                          />
                        </div>
                        <p className="font-display text-[20px] font-extrabold">
                          Tell me about {topic.toLowerCase()}
                        </p>
                        <div>
                          <label htmlFor="contact-message" className="sr-only">
                            Your message
                          </label>
                          <textarea
                            id="contact-message"
                            rows={4}
                            placeholder="Share context, timeline or what you want to build together"
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              if (error) setError("");
                            }}
                            className="neu-input resize-y"
                          />
                        </div>
                        <div className="flex flex-wrap gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setError("");
                              setStep(1);
                            }}
                            className="neu-btn"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={submitting}
                            className="neu-btn neu-btn-primary disabled:opacity-65"
                          >
                            {submitting ? "Sending..." : "Send message"}
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {error ? (
                      <p
                        role="alert"
                        className="text-[14px] font-bold text-[var(--acT)]"
                      >
                        {error}
                      </p>
                    ) : null}
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
