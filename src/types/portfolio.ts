export interface MetricItem {
  label: string;
  value: string;
}

export interface CardDetail {
  id: string;
  title: string;
  category: string;
  badge: string;
  subtitle: string;
  dateOrRank: string;
  description: string;
  highlights: string[];
  metrics: MetricItem[];
  tags: string[];
  verificationUrl?: string;
  verificationLabel?: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  number: string;
}

export interface NavSection {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface PillarItem {
  id: string;
  title: string;
  summary: string;
  tag: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface RoadmapPhase {
  id: string;
  phase: string;
  title: string;
  status: "Mastered" | "In Progress" | "Target Goal";
  summary: string;
  milestones: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  dateOrRank: string;
  summary: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
}
