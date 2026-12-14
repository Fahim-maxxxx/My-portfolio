import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { SKILL_DOMAINS } from "../../data/portfolioData";

interface SkillsSectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function SkillsSection({ onSelectCard }: SkillsSectionProps) {
  return (
    <AnimatedSection id="skills" ariaLabelledBy="skills-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">03 / Arsenal</p>
          <h2 id="skills-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Technical Toolkit
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_DOMAINS.map((domain) => (
            <SpotlightCard
              key={domain.id}
              onClick={(el) => onSelectCard(domain.id, el)}
              ariaLabel={`Open dossier for ${domain.title}`}
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-2xl text-cream">{domain.title}</h3>
                  <ArrowUpRight size={15} strokeWidth={1.5} className="shrink-0 text-cream/50" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs text-cream/55">{domain.subtitle}</p>
                <ul className="mt-5 space-y-2">
                  {domain.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-cream/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
