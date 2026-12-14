import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { ALL_NAV_SECTIONS, NAV_LINKS } from "../../data/navigation";
import { CANDIDATE } from "../../data/portfolioData";

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export function Navbar({ onOpenMobileMenu }: NavbarProps) {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY + 180;
      let current = "hero";
      for (const sec of ALL_NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-black/70 px-5 py-3 backdrop-blur-2xl"
      >
        <a
          href="#hero"
          className="font-serif text-xl tracking-wide text-cream transition-opacity hover:opacity-80"
        >
          {CANDIDATE.name}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-xs tracking-wider uppercase transition-colors ${
                    isActive
                      ? "bg-cream text-black font-medium"
                      : "text-cream/65 hover:text-cream"
                  }`}
                >
                  <span className="mr-1.5 font-serif opacity-60">{link.number}</span>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={CANDIDATE.cvPath}
            download
            className="neu-editorial-btn hidden rounded-full px-4 py-1.5 text-xs tracking-wider uppercase text-cream sm:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="neu-editorial-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-cream lg:hidden"
          >
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
