import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of use — Fahim Shariar",
  description: "Terms for using this portfolio website.",
  alternates: { canonical: "/terms" },
};

// TODO(fahim): have this reviewed against the laws that apply to you before relying on it.
export default function TermsPage() {
  return (
    <LegalLayout title="Terms of use" updated="8 December 2026">
      <p>
        By using this website you agree to these terms. If you do not agree,
        please do not use the site.
      </p>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">About this site</h2>
        <p>
          This is the personal portfolio of Fahim Shariar. It is provided for
          information only. Nothing here is an offer, a contract or professional
          advice.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Content</h2>
        <p>
          Text, design and photographs on this site belong to me unless stated
          otherwise. Please do not copy or republish them without permission.
          Linked projects, such as Transify, are covered by their own licenses
          and terms.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Acceptable use</h2>
        <p>
          Do not attempt to disrupt the site, send spam through the contact
          form, or probe it for security weaknesses. Automated abuse is rate
          limited and may be blocked.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">No warranty</h2>
        <p>
          The site is provided as is. I do not guarantee that it will always be
          available or error free, and I am not liable for losses that result
          from using it or from external links.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Changes</h2>
        <p>
          I may update these terms and the privacy policy. The date at the top
          of each page shows when it last changed.
        </p>
      </section>
    </LegalLayout>
  );
}
