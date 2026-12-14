import { ArrowUpRight, GraduationCap } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { CORE_COURSEWORK, EDUCATION_TIMELINE } from "../../data/portfolioData";

interface EducationSectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function EducationSection({ onSelectCard }: EducationSectionProps) {
  return (
    <AnimatedSection id="education" ariaLabelledBy="education-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">02 / Academics</p>
          <h2 id="education-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Education & Core Coursework
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EDUCATION_TIMELINE.map((edu) => (
            <SpotlightCard
              key={edu.id}
              onClick={(el) => onSelectCard(edu.id, el)}
              ariaLabel={`Open dossier for ${edu.degree}`}
              className="flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-widest uppercase text-cream/50">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap size={14} strokeWidth={1.5} aria-hidden="true" />
                    {edu.period}
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-cream">{edu.degree}</h3>
                <p className="mt-2 text-sm text-cream/75">{edu.institution}</p>
                <p className="mt-1 text-xs text-cream/50">{edu.department}</p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-cream/80">
                {edu.result}
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-2xl">
          <p className="text-xs tracking-widest uppercase text-cream/50">
            8 Core Coursework Foundations
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {CORE_COURSEWORK.map((course) => (
              <span
                key={course}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-cream/80"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
