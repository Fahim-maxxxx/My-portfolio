import { ArrowUpRight, Award } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { ACHIEVEMENTS } from "../../data/portfolioData";

interface AchievementsSectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function AchievementsSection({ onSelectCard }: AchievementsSectionProps) {
  return (
    <AnimatedSection id="achievements" ariaLabelledBy="achievements-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">06 / Milestones</p>
          <h2 id="achievements-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Competitions & Academic Standings
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <SpotlightCard
              key={item.id}
              onClick={(el) => onSelectCard(item.id, el)}
              ariaLabel={`Open dossier for ${item.title}`}
              className="flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-widest uppercase text-cream/55">
                  <span className="inline-flex items-center gap-1.5">
                    <Award size={14} strokeWidth={1.5} aria-hidden="true" />
                    {item.dateOrRank}
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-cream">{item.title}</h3>
                <p className="mt-1 text-xs text-cream/55">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{item.summary}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
