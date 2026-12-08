export type AccentColor = "blue" | "coral" | "purple" | "emerald" | "amber" | "teal";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  mockupType: "hackers-unity" | "harpy-ai" | "github-issue-agent" | "anveshak-ai";
  dotColor: AccentColor;
  ctaColor: AccentColor;
  eyebrow: string;
  title: string;
  description: string;
  metrics: ProjectMetric[];
  tags: string[];
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  reversed?: boolean;
}

export interface ClientProject {
  id: string;
  mockupType: "txai-client" | "client-reflection-scrap";
  dotColor: AccentColor;
  ctaColor: AccentColor;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ExperienceItem {
  company: string;
  subtitle: string;
  role: string;
  dates: string;
}

export const HERO_STATS = [
  { value: "5M+", label: "Platform impressions" },
  { value: "50K+", label: "Community network" },
  { value: "60K+", label: "Students mentored" },
  { value: "#7", label: "Global GitHub rank" },
];

export const PROJECT_INDEX: { label: string; href: string; dot: AccentColor }[] = [
  { label: "Hacker's Unity", href: "#project-hackers-unity", dot: "blue" },
  { label: "Harpy AI", href: "#project-harpy-ai", dot: "coral" },
  { label: "GitHub Issue Agent", href: "#project-github-issue-agent", dot: "purple" },
  { label: "AnveshakAI", href: "#project-anveshak-ai", dot: "emerald" },
  { label: "TxAI Client", href: "#clients", dot: "amber" },
  { label: "Client Reflection Scrap", href: "#clients", dot: "teal" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "project-hackers-unity",
    mockupType: "hackers-unity",
    dotColor: "blue",
    ctaColor: "blue",
    eyebrow: "Hacker's Unity · 2025 — Present",
    title: "Hacker's Unity Platform",
    description:
      "Co-founded and engineered a student-focused technology organization and web platform connecting 50,000+ builders across India and the UK. Generated over 5 million platform impressions while organizing 10+ National & Global hackathons (HackStorm 1.0, HackVision, CodeWars, WCHL 2025) and 30+ tech events across Jaipur, Mumbai, and Delhi.",
    metrics: [
      { value: "5M+", label: "Platform impressions" },
      { value: "50K+", label: "India & UK network" },
      { value: "10+", label: "National & Global hackathons" },
    ],
    tags: ["Next.js", "Supabase", "Agentic AI", "n8n", "SEO"],
    ctaLabel: "Explore impact →",
    ctaHref: "#experience",
    external: false,
    reversed: false,
  },
  {
    id: "project-harpy-ai",
    mockupType: "harpy-ai",
    dotColor: "coral",
    ctaColor: "coral",
    eyebrow: "Agentic AI · 2025 — Present",
    title: "Harpy AI",
    description:
      "Traditional AI is trapped in a chat box. Harpy AI authenticates directly into your applications and completes real tasks inside them — bridging LLM reasoning with authenticated session state and autonomous multi-step execution.",
    metrics: [
      { value: "Auth-First", label: "Direct app login & state" },
      { value: "Autonomous", label: "In-app task completion" },
      { value: "Open Source", label: "Public GitHub repo" },
    ],
    tags: ["Python", "Agentic AI", "LLMs", "LangGraph", "Automation"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt/Harpy-Agentic-AI",
    external: true,
    reversed: true,
  },
  {
    id: "project-github-issue-agent",
    mockupType: "github-issue-agent",
    dotColor: "purple",
    ctaColor: "purple",
    eyebrow: "Autonomous Coding · 2025",
    title: "GitHub Issue Agent",
    description:
      "Autonomous multi-agent AI coding system built for any public GitHub repository. Powered by Google Gemini API and orchestrated with LangGraph to triage issues, investigate codebases, write patches, run tests, and open Pull Requests — paired with a live job inspector, diff viewer, and PR audit tracker.",
    metrics: [
      { value: "Gemini API", label: "Codebase reasoning" },
      { value: "LangGraph", label: "Multi-agent pipeline" },
      { value: "Auto PRs", label: "End-to-end resolution" },
    ],
    tags: ["Python", "LangGraph", "Gemini API", "Next.js", "TypeScript"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt/GitHub-Issue-Agent",
    external: true,
    reversed: false,
  },
  {
    id: "project-anveshak-ai",
    mockupType: "anveshak-ai",
    dotColor: "emerald",
    ctaColor: "emerald",
    eyebrow: "Decentralized AI · 2025",
    title: "AnveshakAI (ICP)",
    description:
      "A decentralized AI-powered knowledge platform running entirely on the Internet Computer Protocol (ICP). Built as a personalized AI that becomes an expert in any domain you provide while ensuring data privacy and decentralization through blockchain technology.",
    metrics: [
      { value: "On-Chain", label: "Internet Computer (ICP)" },
      { value: "Domain RAG", label: "Custom expert knowledge" },
      { value: "Privacy-First", label: "Decentralized compute" },
    ],
    tags: ["ICP", "RAG", "LLMs", "Python", "Blockchain"],
    ctaLabel: "View on GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt",
    external: true,
    reversed: true,
  },
];

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "txai-client",
    mockupType: "txai-client",
    dotColor: "amber",
    ctaColor: "amber",
    eyebrow: "Client Project · Trainzex AI",
    title: "TxAI Client",
    description:
      "End-to-end AI-powered client platform delivered at Trainzex AI — streamlining business workflows, ERP operations, and technical SEO performance.",
    tags: ["Agentic AI", "ERP", "SEO", "Automation"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt/TxAI-Client",
  },
  {
    id: "client-reflection-scrap",
    mockupType: "client-reflection-scrap",
    dotColor: "teal",
    ctaColor: "emerald",
    eyebrow: "Client Project · Data & Automation",
    title: "Client Reflection Scrap",
    description:
      "Automated client data extraction and reflection scraping system engineered for structured intelligence gathering and business workflow automation.",
    tags: ["Python", "Web Scraping", "Automation", "APIs"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt/Client-Reflection-Scrap",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Hacker's Unity",
    subtitle: "5M+ website impressions · 50K+ community network",
    role: "Co-Founder",
    dates: "May 2025 — Present",
  },
  {
    company: "Trainzex AI",
    subtitle: "Client AI products, ERP systems & technical SEO",
    role: "Product Manager",
    dates: "Dec 2025 — Present",
  },
  {
    company: "Internmitra",
    subtitle: "Trained & mentored 60,000+ students in AI & Web",
    role: "Technical Trainer",
    dates: "May 2026 — Aug 2026",
  },
  {
    company: "Nexaboy Solutions",
    subtitle: "Trained students to architect & build real-world products",
    role: "Technical Trainer",
    dates: "2025 — 2026",
  },
  {
    company: "Arya College of Engineering & IT",
    subtitle: "BTech in Artificial Intelligence & Data Science",
    role: "Undergraduate",
    dates: "2021 — 2025",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Concepts",
    items: ["Generative AI", "LLMs", "Agentic AI", "AI Agents", "RAG", "AI Automation"],
  },
  {
    title: "Frameworks",
    items: [
      "LangChain",
      "LangGraph",
      "LangSmith",
      "CrewAI",
      "Mem0",
      "Pydantic AI",
      "Firebase",
      "Streamlit",
      "LangFlow",
    ],
  },
  {
    title: "Languages & Tools",
    items: [
      "Python",
      "C++",
      "Git",
      "Claude Code",
      "n8n",
      "Zapier",
      "Supabase",
      "Razorpay",
      "Cursor",
      "Figma",
    ],
  },
];
