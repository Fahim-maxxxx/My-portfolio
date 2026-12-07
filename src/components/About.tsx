"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { profile, type StatItem } from "@/content/profile";
import { Reveal } from "@/components/Reveal";

function StatCounter({ stat }: { stat: StatItem }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(
    prefersReduced ? stat.value : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(stat.value);
      return;
    }
    if (!inView) return;

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const update = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * stat.value));
      if (progress < 1) {
        rafId = requestAnimationFrame(update);
      }
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, stat.value]);

  return (
    <div
      ref={ref}
      className="raised rounded-[22px] px-4 py-5 text-center"
    >
      <strong className="font-display block text-[32px] leading-tight font-extrabold text-[var(--acT)] tabular-nums sm:text-[36px]">
        {displayValue}
      </strong>
      <span className="mt-1 block text-[14px] leading-[1.35] text-[var(--mu)]">
        {stat.label}
      </span>
    </div>
  );
}

export function About({ totalPublicRepos }: { totalPublicRepos: number }) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const stats: StatItem[] = [
    totalPublicRepos > 0
      ? { value: totalPublicRepos, label: "public repositories on GitHub" }
      : profile.about.stats[0],
    profile.about.stats[1],
    profile.about.stats[2],
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-pad"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <Reveal>
            <div
              className="raised group mx-auto w-full max-w-[420px] p-3.5"
              style={{ aspectRatio: "4 / 5", borderRadius: "36px" }}
            >
              <div
                className="pressed relative h-full w-full overflow-hidden"
                style={{ borderRadius: "26px" }}
              >
                <motion.div
                  style={{ y: prefersReduced ? 0 : parallaxY }}
                  className="relative h-[112%] w-full -top-[6%]"
                >
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.aboutAlt}
                    fill
                    sizes="(max-width: 900px) 88vw, 400px"
                    placeholder="blur"
                    blurDataURL={profile.portrait.blurDataURL}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[2.42]"
                    style={{
                      objectPosition: "57% 20%",
                      transform: "scale(2.3)",
                      transformOrigin: "57% 20%",
                    }}
                  />
                </motion.div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <h2
                id="about-heading"
                className="mb-4"
                style={{ fontSize: "clamp(30px, 4.4vw, 48px)" }}
              >
                {profile.about.heading}
              </h2>

              {profile.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="mb-4 max-w-[58ch] text-[17px] leading-[1.7] text-[var(--mu)]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} stat={stat} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
