import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pt-6 pb-14">
      <div className="wrap flex flex-col items-center justify-between gap-4 text-[14px] text-[var(--mu)] sm:flex-row">
        <p>
          © {year} {profile.name}. Built with quiet craft.
        </p>

        <a
          href="#top"
          className="neu-btn !px-5 !py-2.5 !text-[14px] !font-medium text-[var(--mu)] hover:text-[var(--acT)]"
        >
          <ArrowUp size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
