import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { ROADMAP_PHASES } from "../../data/portfolioData";

interface RoadmapSectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function RoadmapSection({ onSelectCard }: RoadmapSectionProps) {
  return (
    <AnimatedSection id="roadmap" ariaLabelledBy="roadmap-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">04 / Roadmap</p>
          <h2 id="roadmap-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Engineering Progression
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_PHASES.map((item) => (
            <SpotlightCard
              key={item.id}
              onClick={(el) => onSelectCard(item.id, el)}
              ariaLabel={`Open dossier for ${item.title}`}
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-widest uppercase">
                  <span className="text-cream/50">{item.phase}</span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-cream/85">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-cream">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/70">{item.summary}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-cream/60">
                  {item.milestones.map((m) => (
                    <li key={m}>— {m}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex items-center justify-end text-cream/50">
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
