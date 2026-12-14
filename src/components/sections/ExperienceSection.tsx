import { ArrowUpRight, Briefcase } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { EXPERIENCES } from "../../data/portfolioData";

interface ExperienceSectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function ExperienceSection({ onSelectCard }: ExperienceSectionProps) {
  return (
    <AnimatedSection id="experience" ariaLabelledBy="experience-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">08 / Experience</p>
          <h2 id="experience-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Leadership, Web & Outreach
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIENCES.map((exp) => (
            <SpotlightCard
              key={exp.id}
              onClick={(el) => onSelectCard(exp.id, el)}
              ariaLabel={`Open dossier for ${exp.role} at ${exp.organization}`}
              className="flex flex-col justify-between p-8"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-widest uppercase text-cream/55">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase size={14} strokeWidth={1.5} aria-hidden="true" />
                    {exp.period}
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-cream sm:text-3xl">{exp.role}</h3>
                <p className="mt-1 text-sm text-cream/65">{exp.organization}</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/75">{exp.summary}</p>
              </div>
              <p className="mt-6 text-xs tracking-wider uppercase text-cream/45">
                Inspect full responsibilities
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
