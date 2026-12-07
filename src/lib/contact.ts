export interface ContactInput {
  topic: string;
  name: string;
  email: string;
  message: string;
}

export type ContactResult =
  | { ok: true; data: ContactInput; honeypot: boolean }
  | { ok: false; error: string };

export const LIMITS = {
  topic: 120,
  name: 120,
  email: 180,
  messageMin: 8,
  messageMax: 4000,
} as const;

const ALLOWED_TOPICS = new Set([
  "AI project",
  "Web or app build",
  "Collaboration",
  "Just saying hello",
  "Portfolio inquiry",
]);

const EMAIL_RE = /^[^\s@<>()\[\]\\,;:"]+@[^\s@<>()\[\]\\,;:"]+\.[^\s@<>()\[\]\\,;:"]+$/;

/** Removes control characters (incl. NUL, ESC) but keeps \n and \t. */
function stripControl(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

/** Single-line fields: no CR/LF at all, which blocks email header injection. */
export function cleanLine(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return stripControl(value)
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, max);
}

/** Multi-line field: normalise line endings and cap blank-line runs. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return stripControl(value)
    .replace(/\r\n?/g, "\n")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim()
    .slice(0, max);
}

export function validateContact(raw: unknown): ContactResult {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request body." };
  }
  const body = raw as Record<string, unknown>;

  // Honeypot: real users never see or fill this field.
  const honeypot =
    typeof body.website === "string" && body.website.trim().length > 0;

  const topicRaw = cleanLine(body.topic, LIMITS.topic);
  const topic = ALLOWED_TOPICS.has(topicRaw) ? topicRaw : "Portfolio inquiry";
  const name = cleanLine(body.name, LIMITS.name);
  const email = cleanLine(body.email, LIMITS.email).toLowerCase();
  const message = cleanText(body.message, LIMITS.messageMax);

  if (!name) return { ok: false, error: "Please enter your name." };
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (message.length < LIMITS.messageMin) {
    return { ok: false, error: "Please add a short note with a few details." };
  }

  return { ok: true, data: { topic, name, email, message }, honeypot };
}
