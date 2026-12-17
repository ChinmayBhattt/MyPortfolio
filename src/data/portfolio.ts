export type AccentColor = "blue" | "coral" | "purple" | "emerald" | "amber" | "teal";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  mockupType: "hackers-unity" | "harpy-ai" | "github-issue-agent";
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
  mockupType: "staycation-villas" | "reflection-scrap";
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
  { value: "5M", label: "Platform impressions" },
  { value: "50K+", label: "Community members" },
  { value: "10+", label: "Hackathons organized" },
  { value: "7", label: "Startups launched" },
];

export const PROJECT_INDEX: { label: string; href: string; dot: AccentColor }[] = [
  { label: "Hacker's Unity", href: "#project-hackers-unity", dot: "blue" },
  { label: "Harpy AI - Harness Agent", href: "#project-harpy-ai", dot: "coral" },
  { label: "GitHub Issue Agent", href: "#project-github-issue-agent", dot: "purple" },
  { label: "Staycation Villas", href: "#clients", dot: "amber" },
  { label: "Reflection Scrap Solutions", href: "#clients", dot: "teal" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "project-hackers-unity",
    mockupType: "hackers-unity",
    dotColor: "blue",
    ctaColor: "blue",
    eyebrow: "Hacker's Unity · Jun 2025 — Nov 2026",
    title: "Hacker's Unity Operations",
    description:
      "Served as Operations Manager leading developer community building, hackathon management, and technical event operations. Organized 10+ National and International Hackathons (HackStorm, WCHL 2025, ChatGPT Codex Hackathon, SPHINX at MNIT, CodeWars, Code Yudh Chandigarh), hosted 15+ tech events across Jaipur, Mumbai, and Delhi, and established 3 official campus chapters while helping grow the network to 50,000+ members and 5 million impressions.",
    metrics: [
      { value: "10+", label: "National & Int'l hackathons" },
      { value: "15+", label: "Tech events hosted" },
      { value: "3", label: "Official campus chapters" },
    ],
    tags: [
      "Hackathon Operations",
      "Campus Outreach",
      "Public Speaking",
      "Workshop Facilitation",
      "Community Building",
    ],
    ctaLabel: "Explore experience →",
    ctaHref: "#experience",
    external: false,
    reversed: false,
  },
  {
    id: "project-harpy-ai",
    mockupType: "harpy-ai",
    dotColor: "coral",
    ctaColor: "coral",
    eyebrow: "Harness Agent · Cloudflare Workers AI",
    title: "Harpy AI - Harness Agent",
    description:
      "Built AI-powered version control, token activity sync, and a code explorer for projects, libraries, and workspace files. Added a Chrome DevTools Protocol (CDP) controller, tools to generate and read canvases, and a zero-dependency scanner that uses OCR to read documents and images.",
    metrics: [
      { value: "CDP", label: "Browser controller" },
      { value: "OCR", label: "Zero-dep doc scanner" },
      { value: "Workers AI", label: "Qwen 3.8 & Gemma 4" },
    ],
    tags: [
      "Cloudflare Workers AI",
      "@cf/qwen/qwen3.8-27b",
      "gemma-4-26b-a4b-it",
      "Supabase",
      "CDP",
    ],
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
    eyebrow: "Autonomous Coding · Python & LangGraph",
    title: "GitHub Issue Agent",
    description:
      "Built AI agents that classify GitHub issues by priority and trace bugs to the relevant source files. Automated patch generation, testing, and the creation of pull requests for review.",
    metrics: [
      { value: "Priority", label: "Issue classification" },
      { value: "Bug Trace", label: "Source file localization" },
      { value: "Auto PRs", label: "Patch, test & review" },
    ],
    tags: ["Python", "LangGraph", "Google Gemini", "GitHub"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt/GitHub-Issue-Agent",
    external: true,
    reversed: false,
  },
];

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "staycation-villas",
    mockupType: "staycation-villas",
    dotColor: "amber",
    ctaColor: "amber",
    eyebrow: "Client Website · Trainzex AI",
    title: "Staycation Villas",
    description:
      "Built with Next.js and React using Supabase for data storage and Resend for email. Integrated Razorpay so guests can pay for villa bookings online, and improved on-page SEO for villa searches by including destination names in page metadata.",
    tags: ["Next.js", "React", "Supabase", "Razorpay", "Resend", "SEO"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt",
  },
  {
    id: "reflection-scrap",
    mockupType: "reflection-scrap",
    dotColor: "teal",
    ctaColor: "emerald",
    eyebrow: "Client Website · Trainzex AI",
    title: "Reflection Scrap Solutions LLP",
    description:
      "Built with Next.js and React using Supabase for data storage and Resend for email. Implemented a customer form to request scrap pickups and added an XML sitemap to help search engines discover and index the company's service pages.",
    tags: ["Next.js", "React", "Supabase", "Resend", "XML Sitemap"],
    ctaLabel: "GitHub →",
    ctaHref: "https://github.com/ChinmayBhattt/Client-Reflection-Scrap",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Hacker's Unity",
    subtitle: "10+ hackathons · 15+ tech events · 3 campus chapters · 50K+ members · 7 startups",
    role: "Operations Manager",
    dates: "Jun 2025 — Nov 2026",
  },
  {
    company: "NexBora Technologies",
    subtitle: "Mentored students on AI & web projects, APIs, databases & ERP-System-For-School",
    role: "Technical Mentor",
    dates: "Jun 2026",
  },
  {
    company: "Trainzex AI",
    subtitle: "Built Staycation Villas & Reflection Scrap Solutions LLP with Next.js, Supabase & SEO",
    role: "Web Development and SEO Intern",
    dates: "Dec 2025 — Feb 2026",
  },
  {
    company: "Arya College of Engineering and IT",
    subtitle: "B.Tech. in Artificial Intelligence and Data Science · Jaipur, India",
    role: "Undergraduate Student",
    dates: "2024 — 2028",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Community",
    items: [
      "Hackathon operations",
      "Public speaking",
      "Student mentoring",
      "Workshop facilitation",
      "Campus outreach",
    ],
  },
  {
    title: "Web & AI",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Python", "LangChain", "Gemini"],
  },
  {
    title: "Cloud & Data",
    items: ["Cloudflare", "Supabase", "Upstash Redis", "Cloudinary", "PostgreSQL", "Vercel"],
  },
  {
    title: "APIs & Tools",
    items: ["Razorpay", "Resend", "NewsAPI", "Quill", "Postman", "MCP Integration", "SEO"],
  },
  {
    title: "Deployment",
    items: [
      "Version control (Git)",
      "GitHub Actions",
      "FTP/FTPS deployment scripts",
      "FileZilla",
    ],
  },
];
