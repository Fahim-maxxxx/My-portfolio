export interface StatItem {
  value: number;
  label: string;
}

export interface SkillChapter {
  id: "build" | "design" | "communicate";
  title: "Build" | "Design" | "Communicate";
  summary: string;
  proofPoints: string[];
  skills: string[];
}

export interface FeaturedProject {
  title: string;
  description: string;
  outcome: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  brandAccent: string;
}

export interface SecondaryHighlight {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  icon: "layout" | "presentation";
}

export interface RepoItem {
  name: string;
  description: string;
  htmlUrl: string;
  homepage?: string | null;
  language?: string | null;
  stars: number;
  topics: string[];
  updatedAt?: string;
}

export interface JourneyItem {
  id: string;
  period: string;
  category: "Project" | "Experience" | "Education" | "Recognition";
  title: string;
  organization: string;
  description: string;
}

export interface ProfileData {
  name: string;
  // TODO(fahim): confirm exact LinkedIn headline (LinkedIn returned /authwall during automated fetch)
  headline: string;
  roleSummary: string;
  // TODO(fahim): confirm your preferred public contact email
  email: string;
  // TODO(fahim): confirm your local IANA timezone (e.g. "Asia/Dhaka")
  timezone: string;
  // TODO(fahim): confirm your city/country display label if you want location shown
  locationLabel: string;
  // TODO(fahim): confirm your typical email reply window
  replyWindow: string;
  availabilityLabel: string;
  siteUrl: string;
  hasCvPdf: boolean;
  socials: {
    linkedin: string;
    github: string;
  };
  portrait: {
    src: string;
    ogSrc: string;
    width: number;
    height: number;
    blurDataURL: string;
    heroAlt: string;
    aboutAlt: string;
    avatarAlt: string;
  };
  hero: {
    lines: [string, string, string];
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    badges: {
      projectTitle: string;
      projectSubtitle: string;
      congressTitle: string;
      congressSubtitle: string;
      availability: string;
    };
  };
  tickerSkills: string[];
  about: {
    heading: string;
    // TODO(fahim): confirm LinkedIn About text, university details, and research focus (LinkedIn showed /authwall)
    paragraphs: string[];
    stats: StatItem[];
  };
  skillChapters: SkillChapter[];
  featuredProject: FeaturedProject;
  secondaryHighlights: SecondaryHighlight[];
  fallbackRepos: RepoItem[];
  repoMetadataOverrides: Record<
    string,
    { description: string; homepage?: string; language?: string }
  >;
  // TODO(fahim): confirm LinkedIn Experience, Education (degree, university, dates), Certificates, Awards, Languages, and Volunteering
  journey: JourneyItem[];
  contact: {
    heading: string;
    lead: string;
    topics: string[];
  };
}

export const profile: ProfileData = {
  name: "Fahim Shariar",
  // TODO(fahim): confirm exact LinkedIn headline once copied from LinkedIn
  headline:
    "AI product builder focused on accessibility and healthcare technology",
  // Verified verbatim from https://github.com/Fahim-maxxxx
  roleSummary:
    "Building scalable web applications with React.js & Node.js | Full-Stack Developer | Research Assistant | AI/ML Enthusiast",
  // TODO(fahim): confirm preferred public contact email (read from local git config user.email)
  email: "fahimshariar557@gmail.com",
  // TODO(fahim): confirm IANA timezone
  timezone: "Asia/Dhaka",
  // TODO(fahim): confirm city and country from LinkedIn
  locationLabel: "Bangladesh",
  // TODO(fahim): confirm expected reply window for the contact success state
  replyWindow: "within 24 to 48 hours",
  availabilityLabel: "Open to new projects",
  // Local-dev fallback only. Production uses NEXT_PUBLIC_SITE_URL or Vercel's production URL (see src/lib/site.ts).
  // TODO(fahim): set NEXT_PUBLIC_SITE_URL once you have a custom domain
  siteUrl: "http://localhost:3000",
  // Set to true only when public/assets/cv.pdf is added
  hasCvPdf: false,
  socials: {
    linkedin: "https://www.linkedin.com/in/fahim-shariar-6676b6381/",
    github: "https://github.com/Fahim-maxxxx",
  },
  portrait: {
    src: "/assets/fahim.jpg",
    ogSrc: "/assets/og-portrait.jpg",
    width: 1200,
    height: 1600,
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDAA4KCw0LCQ4NDA0QDw4RFiQXFhQUFiwgIRokNC43NjMuMjI6QVNGOj1OPjIySGJJTlZYXV5dOEVmbWVabFNbXVn/2wBDAQ8QEBYTFioXFypZOzI7WVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVn/wAARCAAbABQDASIAAhEBAxEB/8QAGgAAAwADAQAAAAAAAAAAAAAAAAQFAQIDBv/EACYQAAIBAwIFBQEAAAAAAAAAAAECAwAEESExBRITFCMGFTJBYVH/xAAXAQEAAwAAAAAAAAAAAAAAAAACAQME/8QAGhEAAgMBAQAAAAAAAAAAAAAAAAECESESE//aAAwDAQACEQMRAD8A42xEEjIxJz/aetrhe9GUwiDeoPul3JKH7SIADJb8rdpZJsPBKHPyYL9flZ/Ny1sSlTE/UcUsvGZnSN2U4wQKKrScQmRuXpnQfYoqxSilRNN6YubO5a38kfIm2AaRtlktZunbxoGY6nO9esvgDFrUmCGMSZCDOd6N5QuNF7p7vrnwqaKtSIvMNBtRR6Fyf//Z",
    heroAlt: "Portrait of Fahim Shariar seated in a tailored navy suit",
    aboutAlt: "Close portrait of Fahim Shariar",
    avatarAlt: "", // decorative: the adjacent link text already says the name
  },
  hero: {
    lines: ["I build AI that", "helps people", "be understood."],
    intro:
      "I am Fahim Shariar, a full-stack developer, research assistant and AI builder creating accessible software with React.js and Node.js. My flagship platform, Transify Care, unites sign-language recognition, Braille reading and speech tools so healthcare works for everyone.",
    primaryCta: "See my work",
    secondaryCta: "Say hello",
    badges: {
      projectTitle: "Transify Care",
      projectSubtitle: "Multi-modal clinical access",
      congressTitle: "AI Builders Congress",
      congressSubtitle: "HealthSphere AI: CareAnywhere",
      availability: "Open to new projects",
    },
  },
  tickerSkills: [
    "Sign-language recognition",
    "UEB Grade 1 Braille",
    "Speech to text",
    "Text to speech",
    "React.js",
    "Node.js",
    "JavaScript",
    "Python",
    "Figma UI design",
    "Healthcare accessibility",
  ],
  about: {
    heading: "Technology should adapt to people",
    // TODO(fahim): confirm LinkedIn About narrative, university degree, and spoken languages
    paragraphs: [
      "I focus on turning complex AI and assistive technologies into calm, dependable products that anyone can pick up immediately. With Transify Care, I brought sign-language gesture recognition, UEB Grade 1 Braille recognition, speech-to-text and text-to-speech together in one healthcare communication workflow.",
      "Alongside AI and accessibility research, I build full-stack web applications with React.js, Node.js, Express and MongoDB, and craft responsive interfaces page by page in Figma before shipping production code.",
    ],
    stats: [
      { value: 6, label: "deployed modules in Transify 2.0" },
      { value: 9, label: "slides in the Congress pitch" },
      { value: 180, label: "seconds scripted to the mark" },
    ],
  },
  skillChapters: [
    {
      id: "build",
      title: "Build",
      summary:
        "Assistive AI modules and full-stack web applications engineered from API layer to browser.",
      proofPoints: [
        "Sign-language gesture and UEB Grade 1 Braille recognition in Transify Care",
        "Real-time speech-to-text and text-to-speech clinical communication tools",
        "REST APIs with Node.js, Express, MongoDB Atlas and JWT cookie auth",
      ],
      skills: [
        "React.js",
        "Node.js",
        "JavaScript",
        "Python",
        "Express",
        "MongoDB Atlas",
        "HTML & CSS 3D",
        "Sign-language AI",
        "Braille recognition",
        "Speech synthesis",
      ],
    },
    {
      id: "design",
      title: "Design",
      summary:
        "Tactile, accessible interfaces planned screen by screen with clear hierarchy and restrained motion.",
      proofPoints: [
        "Redesigned the entire Transify 2.0 web application page by page in Figma",
        "Built light and dark theme systems calibrated for readable contrast",
        "Choreographed purposeful UI and 3D browser motion with CSS and GSAP",
      ],
      skills: [
        "Figma",
        "Page-by-page UI redesign",
        "Responsive systems",
        "Accessibility-first UX",
        "Design tokens",
        "Motion design",
        "GSAP animation",
      ],
    },
    {
      id: "communicate",
      title: "Communicate",
      summary:
        "Clear product framing that translates technical AI architecture into human clinical outcomes.",
      proofPoints: [
        "Entered Transify Care in AI Builders Congress (HealthSphere AI: CareAnywhere)",
        "Authored a nine-slide, exactly 180-second pitch deck timed to the second",
        "Collaborates across engineering and research assistant workflows",
      ],
      skills: [
        "Pitch architecture",
        "Scripted narration",
        "180-second timing",
        "Product storytelling",
        "Technical documentation",
        "Research synthesis",
      ],
    },
  ],
  featuredProject: {
    title: "Transify Care",
    description:
      "A healthcare expansion of Transify 2.0 built for clinical accessibility. It recognizes sign-language gestures, reads UEB Grade 1 Braille, and converts speech to text and text to speech across a unified web experience.",
    outcome:
      "Entered in the AI Builders Congress under HealthSphere AI: CareAnywhere, backed by a page-by-page Figma redesign, 6 deployed modules, and a 9-slide, 180-second narrated pitch.",
    tags: [
      "Gesture recognition",
      "UEB Grade 1 Braille",
      "Speech to text",
      "Text to speech",
      "Healthcare AI",
    ],
    liveUrl: "https://transify20-production.up.railway.app",
    repoUrl: "https://github.com/Safin313-REBORN/Transify_2.0",
    brandAccent: "#8338EC",
  },
  secondaryHighlights: [
    {
      title: "Transify 2.0 Figma redesign",
      description:
        "Complete page-by-page visual and interaction redesign of the Transify 2.0 application in Figma with responsive layouts, clear hierarchy and restrained motion.",
      tags: ["Figma", "Design system", "Responsive UI"],
      href: "https://transify20-production.up.railway.app",
      linkLabel: "Explore redesigned app",
      icon: "layout",
    },
    {
      title: "HealthSphere AI pitch deck",
      description:
        "Nine-slide, exactly 180-second pitch presentation crafted with second-by-second narration and pacing for the AI Builders Congress.",
      tags: ["AI Builders Congress", "9 slides", "180s narration"],
      icon: "presentation",
    },
  ],
  fallbackRepos: [
    {
      name: "Pet-Adoption-Server-Side",
      description:
        "Backend REST API for the PawsHome pet adoption platform built with Node.js, Express, MongoDB Atlas and HTTPOnly JWT authentication.",
      htmlUrl: "https://github.com/Fahim-maxxxx/Pet-Adoption-Server-Side",
      homepage: null,
      language: "JavaScript",
      stars: 0,
      topics: ["nodejs", "express", "mongodb", "jwt"],
      updatedAt: "2026-12-07T20:48:28Z",
    },
    {
      name: "3D-Moving-plane-Animation-",
      description:
        "Browser-native 3D aircraft scene built with CSS cuboid geometry, GSAP propeller and barrel-roll animation, and day-to-night sky transitions.",
      htmlUrl: "https://github.com/Fahim-maxxxx/3D-Moving-plane-Animation-",
      homepage: null,
      language: "HTML",
      stars: 0,
      topics: ["css-3d", "gsap", "animation"],
      updatedAt: "2026-12-07T20:46:45Z",
    },
    {
      name: "python101",
      description:
        "Python programming foundations, core syntax explorations and scripting exercises.",
      htmlUrl: "https://github.com/Fahim-maxxxx/python101",
      homepage: null,
      language: "Python",
      stars: 0,
      topics: ["python"],
      updatedAt: "2025-04-12T17:52:53Z",
    },
  ],
  repoMetadataOverrides: {
    "Pet-Adoption-Server-Side": {
      description:
        "Backend REST API for the PawsHome pet adoption platform built with Node.js, Express, MongoDB Atlas and HTTPOnly JWT authentication.",
      language: "JavaScript",
    },
    "3D-Moving-plane-Animation-": {
      description:
        "Browser-native 3D aircraft scene built with CSS cuboid geometry, GSAP propeller and barrel-roll animation, and day-to-night sky transitions.",
      language: "HTML",
    },
    python101: {
      description:
        "Python programming foundations, core syntax explorations and scripting exercises.",
      language: "Python",
    },
    "My-portfolio": {
      description:
        "Personal portfolio built with Next.js 15, TypeScript, Tailwind CSS v4, Motion and tactile neumorphic surfaces.",
      language: "TypeScript",
    },
  },
  // TODO(fahim): confirm formal LinkedIn Experience roles/employers, Education university/degree/dates, Certificates, and Awards
  journey: [
    {
      id: "transify-care-congress",
      period: "2026",
      category: "Recognition",
      title: "Transify Care — AI Builders Congress entry",
      organization: "HealthSphere AI: CareAnywhere",
      description:
        "Expanded Transify 2.0 for clinical care with sign-language gesture recognition, UEB Grade 1 Braille reading, speech-to-text and text-to-speech, paired with a scripted nine-slide, 180-second pitch.",
    },
    {
      id: "transify-2-redesign",
      period: "2026",
      category: "Project",
      title: "Transify 2.0 product & Figma redesign",
      organization: "Open-source & Railway production deployment",
      description:
        "Redesigned the multi-modal communication platform page by page in Figma for responsive clarity and shipped the live web experience across six functional modules.",
    },
    {
      id: "fullstack-research",
      period: "2025 — Present", // TODO(fahim): confirm exact start year and institution/organization from LinkedIn
      category: "Experience",
      title: "Full-stack developer & research assistant",
      organization: "Web engineering & applied AI/ML", // TODO(fahim): confirm exact lab, university or employer name from LinkedIn
      description:
        "Building full-stack web applications with React.js, Node.js, Express and MongoDB while exploring applied machine learning and accessible human-computer interaction.",
    },
  ],
  contact: {
    heading: "Let’s build something useful",
    lead: "Have an accessibility challenge, AI product idea or collaboration in mind? Walk through three quick steps or reach out on LinkedIn and GitHub.",
    topics: [
      "AI project",
      "Web or app build",
      "Collaboration",
      "Just saying hello",
    ],
  },
};
