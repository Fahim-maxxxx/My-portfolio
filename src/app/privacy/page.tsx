import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy policy — Fahim Shariar",
  description: "How this portfolio handles your data.",
  alternates: { canonical: "/privacy" },
};

// TODO(fahim): have this reviewed against the privacy laws that apply to you before relying on it.
export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy policy" updated="8 December 2026">
      <p>
        This is a personal portfolio. It has no user accounts, no sign-in and
        no database of visitors. This page explains the little data it does
        touch.
      </p>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Contact form</h2>
        <p>
          If you send a message, your name, email address, chosen topic and
          message are sent to my inbox through the email provider Resend so I
          can reply. I use them only to answer you. If email delivery is
          unavailable, the form opens a prefilled message in your own email app
          instead, and nothing is stored by this site.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Logs</h2>
        <p>
          The server records basic technical events, such as a message being
          sent or a request being rate limited, together with your IP address
          for abuse prevention. Message contents and email addresses are not
          written to these logs.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Analytics</h2>
        <p>
          The site uses Vercel Web Analytics to count page views and see which
          countries and devices visitors use. It does not use cookies and does
          not track you across other sites.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">
          Storage in your browser
        </h2>
        <p>
          Your light or dark theme choice is saved in your browser&apos;s local
          storage, and a flag that the intro animation has played is kept for
          the current session. Neither is sent to me, and you can clear them in
          your browser settings.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Other services</h2>
        <p>
          Project data is fetched from the public GitHub API on the server, so
          your browser does not contact GitHub from this site. Links to
          LinkedIn, GitHub and other sites are governed by their own policies.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-[22px] text-[var(--tx)]">Your choices</h2>
        <p>
          You can ask me to delete a message you sent, or to tell you what I
          hold about you, by emailing the address below.
        </p>
      </section>
    </LegalLayout>
  );
}
