import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { AnimatedSection } from "../common/AnimatedSection";
import { SpotlightCard } from "../common/SpotlightCard";
import { CERTIFICATES } from "../../data/portfolioData";

interface CertificatesSectionProps {
  onSelectCard: (id: string, trigger: HTMLElement) => void;
}

export function CertificatesSection({ onSelectCard }: CertificatesSectionProps) {
  return (
    <AnimatedSection id="certificates" ariaLabelledBy="certificates-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-white/10 pb-10">
          <p className="font-serif text-lg text-cream/55">07 / Credentials</p>
          <h2 id="certificates-heading" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Applied Tracks & Credentials
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATES.map((cert) => (
            <SpotlightCard
              key={cert.id}
              onClick={(el) => onSelectCard(cert.id, el)}
              ariaLabel={`Open dossier for ${cert.title}`}
              className="flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-widest uppercase text-cream/55">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck size={14} strokeWidth={1.5} aria-hidden="true" />
                    {cert.date}
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-cream">{cert.title}</h3>
                <p className="mt-1 text-xs text-cream/55">{cert.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{cert.focus}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
