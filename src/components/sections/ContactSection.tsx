import { useState, type FormEvent } from "react";
import { Check, Copy, Download, ExternalLink, Mail, Phone, Send } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { SOCIAL_LINKS } from "../../data/navigation";
import { CANDIDATE } from "../../data/portfolioData";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanMsg.length < 8) {
      setStatus({
        type: "error",
        text: "Please enter your name, a valid email address, and a brief message (at least 8 characters).",
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(`Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMsg}`);
    window.location.href = `mailto:${CANDIDATE.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      text: "Opening your email client with the message prefilled. Thank you for reaching out.",
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <AnimatedSection id="contact" ariaLabelledBy="contact-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">09 / Connect</p>
          <h2 id="contact-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Start a Conversation
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <SpotlightCard className="flex flex-col justify-between p-8">
            <div>
              <h3 className="font-serif text-3xl text-cream">Direct Channels</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Available for software engineering collaborations, accessibility AI research, web builds,
                and embedded prototyping.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm">
                  <span className="inline-flex items-center gap-2.5 text-cream/85">
                    <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                    {CANDIDATE.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="text-xs tracking-wider uppercase text-cream/65 hover:text-cream"
                  >
                    {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <a
                  href={`tel:${CANDIDATE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-cream/85 transition-colors hover:border-white/25"
                >
                  <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                  {CANDIDATE.phone}
                </a>
              </div>

              <div className="mt-6 space-y-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs tracking-wider uppercase text-cream/80 transition-colors hover:border-white/25 hover:text-cream"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <a
              href={CANDIDATE.cvPath}
              download
              className="neu-editorial-btn mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs font-medium tracking-widest uppercase text-cream"
            >
              <Download size={14} strokeWidth={1.5} aria-hidden="true" />
              Download Full Resume (PDF)
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-8">
            <h3 className="font-serif text-3xl text-cream">Send a Message</h3>
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs tracking-wider uppercase text-cream/60">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-cream/40 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs tracking-wider uppercase text-cream/60">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-cream/40 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs tracking-wider uppercase text-cream/60">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project details, goals, or collaboration ideas..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-cream/40 focus:outline-none"
                />
              </div>

              {status ? (
                <p
                  role={status.type === "error" ? "alert" : "status"}
                  className={`text-xs ${status.type === "error" ? "text-red-300" : "text-cream/90"}`}
                >
                  {status.text}
                </p>
              ) : null}

              <button
                type="submit"
                className="neu-editorial-primary inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-medium tracking-widest uppercase"
              >
                <Send size={14} strokeWidth={1.5} aria-hidden="true" />
                Send Message
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
