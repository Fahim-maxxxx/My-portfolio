"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import { ThemeSwitch } from "@/components/ThemeSwitch";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Journey", href: "#journey", id: "journey" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export function Nav() {
  const [activeId, setActiveId] = useState<string>("");
  const [activeChapter, setActiveChapter] = useState<string>("Build");
  const [menuOpen, setMenuOpen] = useState(false);
  const [clockText, setClockText] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const visitorTime = now.toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        });
        const fahimTime = now.toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
          timeZone: profile.timezone,
        });
        setClockText(
          visitorTime === fahimTime
            ? `Available now, ${fahimTime}`
            : `You ${visitorTime}, Fahim ${fahimTime}`
        );
      } catch {
        const fallback = new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        });
        setClockText(`Available now, ${fallback}`);
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -48% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onChapter = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setActiveChapter(custom.detail);
      }
    };
    window.addEventListener("fahim:skill-chapter", onChapter);
    return () => window.removeEventListener("fahim:skill-chapter", onChapter);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-4 py-3.5 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="raised-s mx-auto flex max-w-[1120px] items-center justify-between gap-3 rounded-full py-2 pr-3.5 pl-2.5"
      >
        <a
          href="#top"
          className="font-display flex items-center gap-3 rounded-full pr-2 text-[17px] font-extrabold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="raised-s relative block h-[38px] w-[38px] shrink-0 overflow-hidden rounded-full"
            style={{ boxShadow: "0 0 0 3px var(--bg), var(--out-s)" }}
          >
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.avatarAlt}
              fill
              sizes="48px"
              placeholder="blur"
              blurDataURL={profile.portrait.blurDataURL}
              className="object-cover"
              style={{
                objectPosition: "57% 20%",
                transform: "scale(2.3)",
                transformOrigin: "57% 20%",
              }}
            />
          </span>
          <span>{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-all duration-200 ${
                    isActive
                      ? "pressed text-[var(--acT)]"
                      : "text-[var(--mu)] hover:text-[var(--acT)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === "skills" && isActive ? (
                    <span className="text-[12px] font-bold opacity-85">
                      ({activeChapter})
                    </span>
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <div
            className="pressed hidden items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium whitespace-nowrap text-[var(--mu)] lg:inline-flex"
            aria-label="Availability and local time"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[#3fae6a]"
            />
            <span>{clockText || "Available now"}</span>
          </div>

          <ThemeSwitch />

          <button
            type="button"
            className={` flex h-9 w-9 items-center justify-center rounded-full md:hidden ${
              menuOpen ? "pressed text-[var(--acT)]" : "raised-s text-[var(--tx)]"
            }`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          className="raised mx-auto mt-3 max-w-[1120px] rounded-[28px] p-4 md:hidden"
        >
          <ul className="grid gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-full px-5 py-3 text-[16px] font-medium transition-colors ${
                      isActive
                        ? "pressed font-bold text-[var(--acT)]"
                        : "text-[var(--mu)] hover:text-[var(--acT)]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          {clockText ? (
            <div className="pressed mt-3 flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-[var(--mu)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-[#3fae6a]"
              />
              <span>{clockText}</span>
            </div>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
