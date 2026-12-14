import type {
  AchievementItem,
  CertificateItem,
  ExperienceItem,
  PillarItem,
  RoadmapPhase,
  SkillDomain,
} from "../types/portfolio";

export const CANDIDATE = {
  name: "Fahim Shariar",
  shortName: "Fahim",
  tagline: "Software Engineering Student · AI Product Builder · Embedded Systems",
  location: "Rangpur, Bangladesh",
  email: "fahimshariar557@gmail.com",
  phone: "+880 1407-334906",
  cvPath: "/assets/Fahim_Shariar_Resume.pdf",
  portraitPath: "/assets/fahim.jpg",
  philosophy:
    "Technology earns its place when it removes friction for real people—whether through autonomous hardware, accessible healthcare AI, or resilient web systems.",
  bio: "Undergraduate Software Engineering student at Daffodil International University focused on Web Development, Embedded Systems, AI-driven accessibility products, and Digital Marketing. I bridge practical hardware prototyping with scalable web engineering and clear product storytelling.",
  specialization: "Full-Stack Web Engineering, Embedded Robotics & Assistive AI",
};

export const STORY_PILLARS: PillarItem[] = [
  {
    id: "pillar-web",
    title: "Full-Stack Web Craft",
    summary:
      "Designing and shipping responsive web applications with HTML, CSS, JavaScript, React, and Node.js backed by clean SEO and UX.",
    tag: "Web Engineering",
  },
  {
    id: "pillar-embedded",
    title: "Embedded & Autonomous Systems",
    summary:
      "Prototyping multi-sensor Arduino and ESP32-CAM hardware capable of obstacle avoidance, human detection, and live video telemetry.",
    tag: "Hardware & C/C++",
  },
  {
    id: "pillar-ai",
    title: "Accessibility-First AI Products",
    summary:
      "Building Transify Care for healthcare communication—combining sign-language gestures, UEB Grade 1 Braille, and speech conversion.",
    tag: "Healthcare AI",
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: "edu-diu",
    degree: "B.Sc. in Software Engineering",
    institution: "Daffodil International University",
    department: "Department of Software Engineering",
    period: "Currently Studying",
    result: "Undergraduate",
  },
  {
    id: "edu-hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Police Lines School & College, Rangpur",
    department: "Science Division",
    period: "Completed",
    result: "GPA 4.42 / 5.00",
  },
  {
    id: "edu-ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Police Lines School & College, Rangpur",
    department: "Science Division",
    period: "Completed",
    result: "GPA 5.00 / 5.00",
  },
];

export const CORE_COURSEWORK: string[] = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Computer Networks",
  "Software Design Patterns",
  "Web Engineering",
  "Embedded Systems & IoT",
  "Database Management Systems",
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "skill-languages",
    title: "Programming Languages",
    subtitle: "Core syntax & system-level fluency",
    items: ["HTML5", "CSS3", "JavaScript", "C / C++", "Python (Learning)"],
  },
  {
    id: "skill-embedded",
    title: "Embedded & Hardware",
    subtitle: "Autonomous sensing & motor control",
    items: ["Arduino Uno", "ESP32-CAM", "HC-SR04 Ultrasonic", "PIR & DHT11", "L298N Driver"],
  },
  {
    id: "skill-tools",
    title: "Tools & Platforms",
    subtitle: "Version control, OS & design workflow",
    items: ["Git & GitHub", "Arduino IDE", "Figma Redesign", "Ubuntu Linux", "Windows"],
  },
  {
    id: "skill-strategy",
    title: "Product & Growth",
    subtitle: "Communication, leadership & delivery",
    items: ["Digital Marketing", "SEO & Content", "Problem Solving", "Team Leadership", "English & Bengali"],
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: "road-fundamentals",
    phase: "Phase 01",
    title: "Programming & Web Fundamentals",
    status: "Mastered",
    summary: "Strong foundation in C/C++, HTML, CSS, JavaScript, Git/GitHub, and responsive web architecture.",
    milestones: ["C/C++ core algorithms", "Responsive web production", "Git workflow & Ubuntu Linux"],
  },
  {
    id: "road-embedded",
    phase: "Phase 02",
    title: "Embedded Systems & Robotics",
    status: "Mastered",
    summary: "Multi-sensor integration, real-time obstacle scanning, and wireless video streaming on microcontrollers.",
    milestones: ["Arduino Uno & L298N control", "HC-SR04 + Servo scanning", "ESP32-CAM live telemetry"],
  },
  {
    id: "road-fullstack",
    phase: "Phase 03",
    title: "Full-Stack & Assistive AI",
    status: "In Progress",
    summary: "Scaling React, Node.js, Python, and computer-vision interfaces for real-world accessibility.",
    milestones: ["Transify Care healthcare expansion", "Figma UI/UX system redesign", "Python ML foundations"],
  },
  {
    id: "road-systems",
    phase: "Phase 04",
    title: "Production AI Systems Architecture",
    status: "Target Goal",
    summary: "Deploying low-latency multimodal AI and resilient cloud-edge pipelines for global healthcare access.",
    milestones: ["Edge-cloud inference pipelines", "Accessible WCAG AAA interfaces", "Open-source AI tooling"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-congress",
    title: "AI Builders Congress — HealthSphere AI",
    organization: "CareAnywhere Challenge",
    dateOrRank: "Official Entry",
    summary: "Entered Transify Care with a nine-slide, exactly 180-second narrated pitch deck for accessible healthcare.",
  },
  {
    id: "ach-ssc",
    title: "Perfect GPA 5.00 in SSC",
    organization: "Police Lines School & College, Rangpur",
    dateOrRank: "GPA 5.00",
    summary: "Achieved top academic distinction in Secondary School Certificate examinations.",
  },
  {
    id: "ach-github",
    title: "Open-Source Engineering Portfolio",
    organization: "GitHub (@Fahim-maxxxx)",
    dateOrRank: "4+ Public Repos",
    summary: "Published server-side JavaScript, interactive 3D web animation, and Python learning repositories.",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-transify",
    title: "Transify 2.0 Full UI/UX Redesign",
    issuer: "Figma Product Design",
    date: "2026",
    focus: "Page-by-page responsive redesign with modern motion and accessibility-first hierarchy.",
  },
  {
    id: "cert-arduino",
    title: "Autonomous Rescue Rover Prototyping",
    issuer: "Embedded Systems Lab — DIU",
    date: "2025",
    focus: "Hardware-software integration across ultrasonic, PIR, DHT11, and ESP32-CAM modules.",
  },
  {
    id: "cert-marketing",
    title: "Digital Marketing & Growth Strategy",
    issuer: "Tour Planner BD & PleasureTripBD",
    date: "Applied Track",
    focus: "Campaign analytics, brand promotion, SEO optimization, and social engagement.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-tourplanner",
    role: "Chief Marketing Officer (CMO) & Web Developer",
    organization: "Tour Planner BD",
    period: "Leadership & Web",
    summary:
      "Led digital marketing campaigns and brand promotion while designing, developing, and maintaining the responsive company website with HTML, CSS, JavaScript, and SEO.",
  },
  {
    id: "exp-pleasuretrip",
    role: "Senior Marketing Officer",
    organization: "PleasureTripBD.com",
    period: "Growth & Outreach",
    summary:
      "Planned and executed digital marketing and advertising campaigns for travel packages, managed social channels, and collaborated cross-functionally on customer engagement.",
  },
];
