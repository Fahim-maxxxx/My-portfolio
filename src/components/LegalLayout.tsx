import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/content/profile";

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main id="main-content" className="px-6 pt-10 pb-20">
      <div className="mx-auto max-w-[760px]">
        <Link href="/" className="neu-btn !px-5 !py-2.5 !text-[14px]">
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to the portfolio</span>
        </Link>

        <article className="raised mt-8 p-7 sm:p-11">
          <h1 className="mb-2" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
            {title}
          </h1>
          <p className="mb-8 text-[14px] text-[var(--mu)]">
            Last updated {updated}
          </p>
          <div className="legal-prose grid gap-5 text-[16px] leading-[1.7] text-[var(--mu)]">
            {children}
          </div>
          <p className="mt-9 text-[15px] text-[var(--mu)]">
            Questions? Email{" "}
            <a
              href={`mailto:${profile.email}`}
              className="font-bold text-[var(--acT)] underline underline-offset-4"
            >
              {profile.email}
            </a>
            .
          </p>
        </article>
      </div>
    </main>
  );
}
