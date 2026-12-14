import { useEffect } from "react";
import { X } from "lucide-react";
import { NAV_LINKS } from "../../data/navigation";
import { CANDIDATE } from "../../data/portfolioData";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-xs flex-col justify-between border-l border-white/10 bg-black p-6">
        <div>
          <div className="mb-8 flex items-center justify-between">
            <span className="font-serif text-xl text-cream">{CANDIDATE.name}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="neu-editorial-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-cream"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm tracking-wider uppercase text-cream/80 transition-colors hover:border-white/15 hover:bg-white/[0.03] hover:text-cream"
                >
                  <span>{item.label}</span>
                  <span className="font-serif text-xs text-cream/40">{item.number}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={CANDIDATE.cvPath}
          download
          onClick={onClose}
          className="neu-editorial-primary block w-full rounded-full py-3 text-center text-xs font-medium tracking-wider uppercase"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}
