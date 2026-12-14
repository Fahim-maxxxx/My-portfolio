import { useEffect, useRef } from "react";
import { Check, ExternalLink, X } from "lucide-react";
import type { CardDetail } from "../../types/portfolio";

interface ActiveDetailModalProps {
  detail: CardDetail | null;
  onClose: () => void;
}

export function ActiveDetailModal({ detail, onClose }: ActiveDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!detail) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [detail, onClose]);

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#080808] p-6 shadow-2xl sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-cream/55">
              {detail.category} · {detail.dateOrRank}
            </p>
            <h3 id="modal-title" className="mt-2 font-serif text-3xl text-cream sm:text-4xl">
              {detail.title}
            </h3>
            <p className="mt-1 text-sm text-cream/70">{detail.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close detail dialog"
            className="neu-editorial-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-cream"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <p id="modal-description" className="mt-6 text-sm leading-relaxed text-cream/80 sm:text-base">
          {detail.description}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {detail.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5 text-center"
            >
              <p className="font-mono text-sm font-semibold text-cream sm:text-base">{m.value}</p>
              <p className="mt-0.5 text-[11px] tracking-wider uppercase text-cream/50">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-xs tracking-widest uppercase text-cream/50">Key Highlights</p>
          <ul className="mt-3 space-y-2.5">
            {detail.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-cream/80">
                <Check size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-cream" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {detail.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-cream/75"
            >
              {tag}
            </span>
          ))}
        </div>

        {detail.verificationUrl ? (
          <div className="mt-7 border-t border-white/10 pt-5">
            <a
              href={detail.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-editorial-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider uppercase"
            >
              <span>{detail.verificationLabel || "Verify Externally"}</span>
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
