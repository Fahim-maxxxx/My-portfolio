import { describe, expect, it } from "vitest";
import { cleanLine, cleanText, validateContact } from "@/lib/contact";

const valid = {
  topic: "AI project",
  name: "Ada Lovelace",
  email: "Ada@Example.com",
  message: "Hello Fahim, I would like to talk about a project.",
};

describe("validateContact", () => {
  it("accepts a valid payload and normalises the email", () => {
    const r = validateContact(valid);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.email).toBe("ada@example.com");
      expect(r.honeypot).toBe(false);
    }
  });

  it.each([null, undefined, "text", 42, [], [valid]])(
    "rejects non-object body %p",
    (body) => {
      expect(validateContact(body).ok).toBe(false);
    }
  );

  it("rejects missing name, bad email and short message", () => {
    expect(validateContact({ ...valid, name: "  " }).ok).toBe(false);
    expect(validateContact({ ...valid, email: "not-an-email" }).ok).toBe(false);
    expect(validateContact({ ...valid, email: "a@b" }).ok).toBe(false);
    expect(validateContact({ ...valid, message: "hi" }).ok).toBe(false);
  });

  it("rejects non-string field types instead of throwing", () => {
    expect(validateContact({ ...valid, name: { $ne: null } }).ok).toBe(false);
    expect(validateContact({ ...valid, message: ["x"] }).ok).toBe(false);
  });

  it("falls back to a safe topic when an unknown topic is sent", () => {
    const r = validateContact({ ...valid, topic: "<script>alert(1)</script>" });
    expect(r.ok && r.data.topic).toBe("Portfolio inquiry");
  });

  it("blocks email header injection through CR/LF in single-line fields", () => {
    const r = validateContact({
      ...valid,
      name: "Eve\r\nBcc: victim@example.com",
    });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.name).not.toMatch(/[\r\n]/);
  });

  it("rejects an email containing CR/LF or angle brackets", () => {
    expect(
      validateContact({ ...valid, email: "a@b.com\nBcc: x@y.com" }).ok
    ).toBe(false);
    expect(validateContact({ ...valid, email: "<a@b.com>" }).ok).toBe(false);
  });

  it("flags the honeypot", () => {
    const r = validateContact({ ...valid, website: "http://spam.example" });
    expect(r.ok && r.honeypot).toBe(true);
  });

  it("caps message length", () => {
    const r = validateContact({ ...valid, message: "a".repeat(9000) });
    expect(r.ok && r.data.message.length).toBe(4000);
  });
});

describe("sanitizers", () => {
  it("strips control characters", () => {
    expect(cleanLine("a\u0000b\u001Bc", 10)).toBe("abc");
    expect(cleanText("a\u0000b\nc", 10)).toBe("ab\nc");
  });

  it("collapses runaway blank lines", () => {
    expect(cleanText("a\n\n\n\n\n\nb", 50)).toBe("a\n\n\nb");
  });
});
