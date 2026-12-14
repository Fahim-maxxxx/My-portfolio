import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { CANDIDATE } from "../../data/portfolioData";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Luxury Cursive Marquee behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.06]"
      >
        <div className="script-marquee-track font-script text-[130px] leading-none whitespace-nowrap text-cream sm:text-[190px]">
          <span className="mx-10">Fahim Shariar</span>
          <span className="mx-10">Software Engineering</span>
          <span className="mx-10">Transify Care</span>
          <span className="mx-10">Fahim Shariar</span>
          <span className="mx-10">Software Engineering</span>
          <span className="mx-10">Transify Care</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs tracking-widest uppercase text-cream/75">
            <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>{CANDIDATE.location} · Daffodil International University</span>
          </div>

          <h1 className="mt-7 font-serif text-5xl leading-[1.02] tracking-tight text-cream sm:text-7xl lg:text-[78px]">
            Engineering software, robotics, and accessible AI.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70 sm:text-lg">
            {CANDIDATE.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="neu-editorial-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-medium tracking-widest uppercase"
            >
              <span>Explore Work</span>
              <ArrowDownRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={CANDIDATE.cvPath}
              download
              className="neu-editorial-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-medium tracking-widest uppercase text-cream"
            >
              <Download size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Portrait cutout with ambient radial bloom and smooth hover zoom */}
        <div className="relative mx-auto w-full max-w-[380px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(239,238,233,0.18) 0%, rgba(239,238,233,0.03) 52%, transparent 72%)",
            }}
          />
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/[0.025] p-3 backdrop-blur-2xl">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
              <img
                src={CANDIDATE.portraitPath}
                alt="Portrait of Fahim Shariar"
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-cream/70">
              <span className="font-serif text-base text-cream">{CANDIDATE.name}</span>
              <span className="tracking-wider uppercase">B.Sc. SWE · DIU</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
