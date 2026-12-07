"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Award, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const [showIntro, setShowIntro] = useState(false);
  const [progress, setProgress] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const archRef = useRef<HTMLDivElement | null>(null);
  const badge1Ref = useRef<HTMLDivElement | null>(null);
  const badge2Ref = useRef<HTMLDivElement | null>(null);
  const badge3Ref = useRef<HTMLDivElement | null>(null);

  const finishIntro = useCallback(() => {
    setShowIntro(false);
    document.body.classList.remove("intro-active");
    try {
      sessionStorage.setItem("fahim-stage-seen", "1");
    } catch {
      // Ignore storage restriction
    }
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    let alreadySeen = false;
    try {
      alreadySeen = Boolean(sessionStorage.getItem("fahim-stage-seen"));
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    setShowIntro(true);
    document.body.classList.add("intro-active");

    const durationMs = 1550;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finishIntro, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelAnimationFrame(rafId);
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("intro-active");
    };
  }, [finishIntro, prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const stage = stageRef.current;
    const arch = archRef.current;
    if (!stage || !arch) return;

    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    arch.style.transform = `rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
    if (badge1Ref.current) {
      badge1Ref.current.style.transform = `translate3d(${(x * -24).toFixed(1)}px, ${(y * -24).toFixed(1)}px, 0)`;
    }
    if (badge2Ref.current) {
      badge2Ref.current.style.transform = `translate3d(${(x * 22).toFixed(1)}px, ${(y * 20).toFixed(1)}px, 0)`;
    }
    if (badge3Ref.current) {
      badge3Ref.current.style.transform = `translate3d(${(x * 16).toFixed(1)}px, ${(y * -18).toFixed(1)}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    if (archRef.current) archRef.current.style.transform = "";
    if (badge1Ref.current) badge1Ref.current.style.transform = "";
    if (badge2Ref.current) badge2Ref.current.style.transform = "";
    if (badge3Ref.current) badge3Ref.current.style.transform = "";
  };

  return (
    <LayoutGroup>
      <AnimatePresence>
        {showIntro ? (
          <motion.div
            key="intro-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-50 grid place-items-center bg-[var(--bg)] px-6"
            role="dialog"
            aria-modal="false"
            aria-label="Loading portfolio stage"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-6">
                <motion.div
                  layoutId="hero-arch-frame"
                  className="relative h-[168px] w-[128px] p-2.5"
                  style={{
                    borderRadius: "999px 999px 22px 22px",
                    backgroundColor: "var(--bg)",
                    boxShadow: "var(--out)",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 128 168"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M 4 64 A 60 60 0 0 1 124 64 L 124 146 A 18 18 0 0 1 106 164 L 22 164 A 18 18 0 0 1 4 146 Z"
                      fill="none"
                      stroke="var(--acT)"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      pathLength={100}
                      strokeDasharray={100}
                      strokeDashoffset={100 - progress}
                    />
                  </svg>
                  <div
                    className="pressed relative h-full w-full overflow-hidden"
                    style={{
                      borderRadius: "999px 999px 15px 15px",
                      clipPath: `inset(${100 - progress}% 0 0 0)`,
                    }}
                  >
                    <Image
                      src={profile.portrait.src}
                      alt={profile.portrait.heroAlt}
                      fill
                      sizes="140px"
                      placeholder="blur"
                      blurDataURL={profile.portrait.blurDataURL}
                      className="object-cover"
                      style={{ objectPosition: "50% 18%" }}
                    />
                  </div>
                </motion.div>

                <div className="text-left">
                  <span className="font-display block text-[44px] leading-none font-extrabold text-[var(--acT)] tabular-nums">
                    {progress}
                  </span>
                  <p className="mt-1.5 text-[15px] font-medium text-[var(--mu)]">
                    Setting the stage
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={finishIntro}
                className="raised-s mt-7 rounded-full px-5 py-2 text-[14px] font-medium text-[var(--mu)] transition-colors hover:text-[var(--tx)]"
              >
                Skip intro
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <section
        id="top"
        aria-label="Introduction"
        className="flex min-h-[100svh] items-center pt-[112px] pb-[64px]"
      >
        <div className="wrap grid w-full grid-cols-1 items-center gap-11 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <h1
              className="mb-6"
              style={{ fontSize: "clamp(42px, 6.2vw, 84px)" }}
            >
              <span className="hero-line-mask">
                <span className="hero-line-inner">{profile.hero.lines[0]}</span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner hero-line-2">
                  {profile.hero.lines[1]}
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner hero-line-3">
                  {profile.hero.lines[2]}
                </span>
              </span>
            </h1>

            <p className="hero-intro-fade mb-8 max-w-[48ch] text-[17px] leading-[1.7] text-[var(--mu)]">
              {profile.hero.intro}
            </p>

            <div className="hero-btns-fade flex flex-wrap items-center gap-4">
              <a href="#work" className="neu-btn neu-btn-primary">
                {profile.hero.primaryCta}
              </a>
              <a href="#contact" className="neu-btn">
                {profile.hero.secondaryCta}
              </a>
              {profile.hasCvPdf ? (
                <a
                  href="/assets/cv.pdf"
                  download
                  className="neu-btn"
                >
                  Download CV
                </a>
              ) : null}
            </div>
          </div>

          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="order-[-1] relative mx-auto grid w-full max-w-[460px] place-items-center lg:order-none"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              ref={archRef}
              layoutId="hero-arch-frame"
              className="w-[min(430px,86vw)] p-4 transition-transform duration-200 ease-out"
              style={{
                aspectRatio: "4 / 5.3",
                borderRadius: "999px 999px 44px 44px",
                backgroundColor: "var(--bg)",
                boxShadow: "var(--out-lg)",
              }}
            >
              <div
                className="pressed arch-vignette hero-arch-reveal relative h-full w-full overflow-hidden"
                style={{ borderRadius: "999px 999px 30px 30px" }}
              >
                <Image
                  src={profile.portrait.src}
                  alt={profile.portrait.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 86vw, 430px"
                  placeholder="blur"
                  blurDataURL={profile.portrait.blurDataURL}
                  className="object-cover"
                  style={{ objectPosition: "50% 18%" }}
                />
              </div>
            </motion.div>

            {/* Floating Badge 1: Transify Care */}
            <div
              ref={badge1Ref}
              className="hero-badge-1 raised-s absolute bottom-[11%] left-0 flex items-start gap-2.5 rounded-[22px] px-4 py-3 text-[13px] leading-snug transition-transform duration-200 ease-out sm:-left-3 sm:px-5 sm:py-3.5 sm:text-[14px]"
            >
              <Sparkles
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[var(--acT)]"
              />
              <div>
                <strong className="font-display block text-[15px] font-extrabold text-[var(--tx)] sm:text-[16px]">
                  {profile.hero.badges.projectTitle}
                </strong>
                <span className="text-[var(--mu)]">
                  {profile.hero.badges.projectSubtitle}
                </span>
              </div>
            </div>

            {/* Floating Badge 2: AI Builders Congress entry */}
            <div
              ref={badge3Ref}
              className="hero-badge-3 raised-s absolute right-0 bottom-[30%] flex items-start gap-2 rounded-[20px] px-3.5 py-2.5 text-[12px] leading-snug transition-transform duration-200 ease-out sm:-right-4 sm:bottom-[26%] sm:gap-2.5 sm:rounded-[22px] sm:px-4 sm:py-3 sm:text-[13px]"
            >
              <Award
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[var(--acT)]"
              />
              <div>
                <strong className="font-display block text-[14px] font-extrabold text-[var(--tx)] sm:text-[15px]">
                  {profile.hero.badges.congressTitle}
                </strong>
                <span className="text-[var(--mu)]">
                  {profile.hero.badges.congressSubtitle}
                </span>
              </div>
            </div>

            {/* Availability Badge */}
            <div
              ref={badge2Ref}
              className="hero-badge-2 raised-s absolute top-[14%] right-0 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-transform duration-200 ease-out sm:-right-3 sm:px-5 sm:py-3 sm:text-[14px]"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                  background: "linear-gradient(135deg, var(--g1), var(--g2))",
                }}
              />
              <span className="font-medium text-[var(--tx)]">
                {profile.hero.badges.availability}
              </span>
            </div>
          </div>
        </div>
      </section>
    </LayoutGroup>
  );
}
