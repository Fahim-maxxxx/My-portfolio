import type { NavLinkItem, NavSection, SocialLink } from "../types/portfolio";

export const NAV_LINKS: NavLinkItem[] = [
  { id: "story", label: "Story", number: "01" },
  { id: "education", label: "Academics", number: "02" },
  { id: "skills", label: "Arsenal", number: "03" },
  { id: "roadmap", label: "Roadmap", number: "04" },
  { id: "projects", label: "Work", number: "05" },
  { id: "achievements", label: "Milestones", number: "06" },
  { id: "experience", label: "Experience", number: "08" },
  { id: "contact", label: "Connect", number: "09" },
];

export const ALL_NAV_SECTIONS: NavSection[] = [
  { id: "hero", label: "Home" },
  { id: "story", label: "Story" },
  { id: "education", label: "Academics" },
  { id: "skills", label: "Arsenal" },
  { id: "roadmap", label: "Roadmap" },
  { id: "projects", label: "Work" },
  { id: "achievements", label: "Milestones" },
  { id: "certificates", label: "Credentials" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Connect" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Fahim-maxxxx",
    handle: "github.com/Fahim-maxxxx",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fahim-shariar-6676b6381/",
    handle: "linkedin.com/in/fahim-shariar-6676b6381",
  },
  {
    label: "Transify Live",
    href: "https://transify20-production.up.railway.app",
    handle: "transify20-production.up.railway.app",
  },
];
