"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/Reveal";

export function Journey() {
  const entries = profile.journey;
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = itemRefs.current.filter(
      (el): el is HTMLDivElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) {
          if (entry.isIntersecting) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.journeyIdx ?? 0
            );
            setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-38% 0px -44% 0px", threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const remaining = Math.max(0, entries.length - 1 - activeIndex);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="section-pad"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2
                id="journey-heading"
                className="mb-3"
                style={{ fontSize: "clamp(30px, 4.4vw, 48px)" }}
              >
                Journey
              </h2>
              <p className="mb-6 max-w-[42ch] text-[var(--mu)]">
                Key milestones across assistive healthcare AI, interface systems
                and full-stack engineering.
              </p>

              <div
                className="pressed inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-[14px] font-medium text-[var(--mu)]"
                aria-live="polite"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, var(--g1), var(--g2))",
                  }}
                />
                <span>
                  {remaining === 0
                    ? "Final milestone in view"
                    : `${remaining} ${
                        remaining === 1 ? "milestone" : "milestones"
                      } ahead`}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="relative grid gap-6 pl-11 sm:pl-12">
            {/* Pressed vertical timeline track */}
            <div
              aria-hidden="true"
              className="pressed absolute top-2 bottom-2 left-3 w-1.5 rounded-full"
            />

            {entries.map((entry, idx) => {
              const isActive = idx === activeIndex;
              const isEarlier = idx < activeIndex;

              return (
                <div
                  key={entry.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-journey-idx={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`raised relative origin-left cursor-pointer transition-all duration-500 ${
                    isActive
                      ? "p-7 sm:p-8 opacity-100"
                      : isEarlier
                      ? "p-5 sm:p-6 opacity-65 scale-[0.98]"
                      : "p-6 sm:p-7 opacity-80 scale-[0.985]"
                  }`}
                  style={{
                    boxShadow: isActive ? "var(--out-lg)" : "var(--out)",
                  }}
                >
                  {/* Brass timeline marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[38px] top-7 h-[18px] w-[18px] rounded-full transition-transform duration-300 sm:-left-[42px]"
                    style={{
                      background: isActive
                        ? "linear-gradient(135deg, var(--g1), var(--g2))"
                        : "var(--bg)",
                      boxShadow: isActive
                        ? "0 0 0 5px var(--bg), var(--out-s)"
                        : "var(--in)",
                      transform: isActive ? "scale(1.1)" : "scale(0.9)",
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14px] font-bold text-[var(--acT)]">
                      {entry.period}
                    </span>
                    <span className="pressed rounded-full px-3.5 py-1 text-[12px] font-bold text-[var(--mu)]">
                      {entry.category}
                    </span>
                  </div>

                  <h3 className="mt-2 text-[21px] sm:text-[23px]">
                    {entry.title}
                  </h3>
                  <p className="mt-0.5 text-[14px] font-medium text-[var(--acT)]">
                    {entry.organization}
                  </p>
                  <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.65] text-[var(--mu)]">
                    {entry.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
