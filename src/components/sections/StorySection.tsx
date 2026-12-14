import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { CANDIDATE, STORY_PILLARS } from "../../data/portfolioData";

interface StorySectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function StorySection({ onSelectCard }: StorySectionProps) {
  return (
    <AnimatedSection id="story" ariaLabelledBy="story-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-serif text-lg text-cream/55">01 / Story</p>
            <h2 id="story-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
              Executive Narrative & Pillars
            </h2>
          </div>
          <p className="max-w-md text-sm tracking-wide text-cream/65">
            Target specialization: <span className="text-cream">{CANDIDATE.specialization}</span>
          </p>
        </div>

        <blockquote className="mt-10 border-l border-cream/30 pl-6 font-serif text-2xl leading-snug text-cream/90 sm:text-3xl">
          “{CANDIDATE.philosophy}”
        </blockquote>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STORY_PILLARS.map((pillar) => (
            <SpotlightCard
              key={pillar.id}
              onClick={(el) => onSelectCard(pillar.id, el)}
              ariaLabel={`Open dossier for ${pillar.title}`}
              className="flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-widest uppercase text-cream/50">
                  <span>{pillar.tag}</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-cream">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{pillar.summary}</p>
              </div>
              <p className="mt-6 text-xs tracking-wider uppercase text-cream/45">
                Inspect dossier
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
