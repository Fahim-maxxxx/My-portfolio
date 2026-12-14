import { useCallback, useRef, useState } from "react";
import { GlobalCursorSpotlight } from "./components/common/GlobalCursorSpotlight";
import { Navbar } from "./components/layout/Navbar";
import { MobileDrawer } from "./components/layout/MobileDrawer";
import { Footer } from "./components/layout/Footer";
import { ActiveDetailModal } from "./components/modals/ActiveDetailModal";
import { HeroSection } from "./components/sections/HeroSection";
import { StorySection } from "./components/sections/StorySection";
import { EducationSection } from "./components/sections/EducationSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { RoadmapSection } from "./components/sections/RoadmapSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { AchievementsSection } from "./components/sections/AchievementsSection";
import { CertificatesSection } from "./components/sections/CertificatesSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ContactSection } from "./components/sections/ContactSection";
import { CARD_DETAILS } from "./data/cardDetails";

export default function App() {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleSelectCard = useCallback((id: string, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    setActiveCardId(id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveCardId(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const activeDetail = activeCardId ? CARD_DETAILS[activeCardId] ?? null : null;

  return (
    <div className="relative min-h-screen bg-black text-cream">
      <GlobalCursorSpotlight />
      <Navbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
      <MobileDrawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main className="relative z-10">
        <HeroSection />
        <StorySection onSelectCard={handleSelectCard} />
        <EducationSection onSelectCard={handleSelectCard} />
        <SkillsSection onSelectCard={handleSelectCard} />
        <RoadmapSection onSelectCard={handleSelectCard} />
        <ProjectsSection />
        <AchievementsSection onSelectCard={handleSelectCard} />
        <CertificatesSection onSelectCard={handleSelectCard} />
        <ExperienceSection onSelectCard={handleSelectCard} />
        <ContactSection />
      </main>

      <Footer />
      <ActiveDetailModal detail={activeDetail} onClose={handleCloseModal} />
    </div>
  );
}
