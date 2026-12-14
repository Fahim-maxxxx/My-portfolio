"use client";

import { useRef, useState } from "react";
import { Code2, Compass, Mic } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/Reveal";

const CHAPTER_ICONS = {
  build: Code2,
  design: Compass,
  communicate: Mic,
} as const;

export function Skills() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const dragState = useRef({ active: false, startX: 0, startLeft: 0 });

  const chapters = profile.skillChapters;

  const notifyChapter = (idx: number) => {
    setActiveIdx(idx);
    const title = chapters[idx]?.title;
    if (title && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("fahim:skill-chapter", { detail: title })
      );
    }
  };

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const ratio = maxScroll > 0 ? rail.scrollLeft / maxScroll : 0;
    setScrollRatio(Math.max(0, Math.min(1, ratio)));

    const approxIdx = Math.min(
      chapters.length - 1,
      Math.max(0, Math.round(ratio * (chapters.length - 1)))
    );
    if (approxIdx !== activeIdx) {
      notifyChapter(approxIdx);
    }
  };

  const scrollToChapter = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[index] as HTMLElement | undefined;
    if (card) {
      rail.scrollTo({
        left: card.offsetLeft - rail.offsetLeft,
        behavior: "smooth",
      });
      notifyChapter(index);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !railRef.current) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startLeft: railRef.current.scrollLeft,
    };
    railRef.current.style.scrollSnapType = "none";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !railRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    railRef.current.scrollLeft = dragState.current.startLeft - dx;
  };

  const endDrag = () => {
    if (!dragState.current.active || !railRef.current) return;
    dragState.current.active = false;
    railRef.current.style.scrollSnapType = "";
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-pad"
    >
      <div className="wrap">
        <Reveal>
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2
                id="skills-heading"
                className="mb-3"
                style={{ fontSize: "clamp(30px, 4.4vw, 48px)" }}
              >
                What I work with
              </h2>
              <p className="max-w-[54ch] text-[var(--mu)]">
                Three chapters across engineering, product design and technical
                storytelling. Drag sideways or pick a chapter.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2.5"
              role="group"
              aria-label="Jump to skill chapter"
            >
              {chapters.map((ch, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => scrollToChapter(idx)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${
                      isSelected
                        ? "pressed font-bold text-[var(--acT)]"
                        : "raised-s text-[var(--mu)] hover:text-[var(--tx)]"
                    }`}
                  >
                    {ch.title}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            ref={railRef}
            onScroll={handleScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            tabIndex={0}
            aria-label="Skill chapters horizontal rail"
            className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-7 overflow-x-auto px-6 pt-6 pb-9 cursor-grab active:cursor-grabbing"
          >
            {chapters.map((chapter) => {
              const Icon = CHAPTER_ICONS[chapter.id];
              return (
                <article
                  key={chapter.id}
                  className="raised flex min-h-[420px] w-[min(540px,86vw)] shrink-0 snap-start flex-col justify-between gap-6 p-7 sm:p-9"
                >
                  <div className="grid gap-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="pressed inline-flex items-center gap-3 rounded-full px-5 py-2.5">
                        <Icon
                          size={20}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="text-[var(--acT)]"
                        />
                        <h3 className="text-[26px] sm:text-[30px]">
                          {chapter.title}
                        </h3>
                      </div>
                    </div>

                    <p className="max-w-[48ch] text-[16px] text-[var(--mu)]">
                      {chapter.summary}
                    </p>

                    <ul className="grid gap-3">
                      {chapter.proofPoints.map((point) => (
                        <li
                          key={point}
                          className="pressed rounded-[18px] px-4 py-3 text-[15px] leading-snug text-[var(--tx)]"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2.5">
                      {chapter.skills.map((skill) => (
                        <span
                          key={skill}
                          className="pressed rounded-full px-4 py-2 text-[14px] font-medium text-[var(--mu)] transition-colors hover:text-[var(--acT)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            className="pressed h-2 w-full overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              className="h-full w-1/3 rounded-full transition-[margin-left] duration-150 ease-out"
              style={{
                marginLeft: `${(scrollRatio * 66.6667).toFixed(2)}%`,
                background: "linear-gradient(90deg, var(--g1), var(--g2))",
              }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
