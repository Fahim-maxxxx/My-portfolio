import { ArrowUp } from "lucide-react";
import { CANDIDATE } from "../../data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-serif text-lg text-cream">
            © {year} {CANDIDATE.name}
          </p>
          <p className="mt-1 max-w-md text-xs text-cream/55">
            Crafted with restraint — software, robotics, and accessible AI.
          </p>
        </div>

        <a
          href="#hero"
          className="neu-editorial-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-wider uppercase text-cream"
        >
          <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
