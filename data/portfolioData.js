export const SITE_CONFIG = {
  name: "Anandhu Anil",
  role: "AI Growth Engineer | AI Automation & MarTech",
  headline: "AI growth engineer who ships code that brings in leads.",
  summary:
    "Turned ~50K paid visitors a month into 10+ qualified leads for a fintech brand, reached 300K people a month with A/B-tested Meta and Google ads, and replaced manual CRM and content work with n8n, Zapier, and OpenAI/Claude automations.",
  location: "Ahmedabad, Gujarat",
  phone: "+91 99043 59132",
  email: "anandhuanil14377@gmail.com",
  availability: "Open for AI Growth & Engineering",
  languages: ["English", "Hindi", "Gujarati", "Malayalam"],
  socials: [
    {
      key: "linkedin",
      label: "LinkedIn",
      handle: "anandhu-anil024",
      href: "https://www.linkedin.com/in/anandhu-anil024",
    },
    {
      key: "github",
      label: "GitHub",
      handle: "AnandhuAnil14377",
      href: "https://github.com/AnandhuAnil14377",
    },
    {
      key: "mail",
      label: "Email",
      handle: "anandhuanil14377@gmail.com",
      href: "mailto:anandhuanil14377@gmail.com",
    },
  ],
};

export const GITHUB_PROFILE_URL = "https://github.com/AnandhuAnil14377";
export const GITHUB_REPOS_URL = "https://github.com/AnandhuAnil14377?tab=repositories";

export const GITHUB_REPOS_FALLBACK = [
  {
    id: "funddesk_ai",
    name: "FundDesk_ai",
    description:
      "RAG support agent for mutual fund investors with guardrails — grounded answers, advice refusal & audit telemetry.",
    language: "Python",
    html_url: "https://github.com/AnandhuAnil14377/FundDesk_ai",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: "debtgraph",
    name: "Debtgraph",
    description:
      "Expense intelligence & fraud detection platform — NetworkX financial graphs, Isolation Forest & SHAP explanations.",
    language: "JavaScript",
    html_url: "https://github.com/AnandhuAnil14377/Debtgraph",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: "speak-studio",
    name: "speak-studio",
    description:
      "Practise professional spoken English on realistic AI voice calls with real-time feedback.",
    language: "HTML",
    html_url: "https://github.com/AnandhuAnil14377/speak-studio",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: "twiggygenie",
    name: "TwiggyGenie",
    description: "TypeScript automation & AI product build.",
    language: "TypeScript",
    html_url: "https://github.com/AnandhuAnil14377/TwiggyGenie",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: "transitops",
    name: "TransitOps",
    description:
      "MERN fleet operations dashboard with JWT authentication, RBAC permissions, and live KPI dashboards.",
    language: "JavaScript",
    html_url: "https://github.com/AnandhuAnil14377/TransitOps",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: "vft",
    name: "VFT",
    description: "Web & financial engineering repository.",
    language: "TypeScript",
    html_url: "https://github.com/AnandhuAnil14377/VFT",
    stargazers_count: 0,
    forks_count: 0,
  },
];

export const IMPACT_STATS = [
  { end: 300, suffix: "K+", label: "Monthly Ad Reach", color: "#22d3ee" },
  { end: 50, suffix: "K+", label: "Monthly Visitors Converted", color: "#e6e6e6" },
  { end: 3000, suffix: "+", label: "Transactions ML-Audited", color: "#22d3ee" },
  { end: 1000, suffix: "+", label: "Monthly Records Reconciled", color: "#e6e6e6" },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Growth & MarTech",
  "AI & Automation",
  "ML & Data",
  "Full-Stack SaaS",
  "Client Websites",
];

export const FALLBACK_PROJECTS = [
  {
    _id: "leadlift",
    slug: "leadlift-growth-experiment-landing-page",
    category: "Growth & MarTech",
    title: "LeadLift — Growth Experiment Landing Page",
    description:
      "Self-experimenting lead-gen landing page with A/B variants, a 4-step GA4 conversion funnel, Zapier CRM routing, and a built-in statistical significance calculator.",
    longDescription:
      "Engineered a conversion-focused landing system that runs its own controlled A/B experiments. Tracks a 4-step GA4 funnel (view → calculator → form → lead) segmented by variant and UTM source, routes qualified leads straight to CRM via Zapier webhooks, and computes lift and p-value significance in real time to declare winning creatives.",
    challenge:
      "Marketing teams often rely on guesswork or disjointed third-party tools to connect ad UTM parameters, on-page engagement calculators, CRM lead routing, and statistical A/B validation.",
    solution:
      "Built a unified JavaScript experiment engine instrumented with custom GA4 events across 4 funnel stages, instant Zapier webhook dispatch on form submission, and an embedded two-proportion z-test significance calculator.",
    results:
      "Enabled deterministic A/B winner selection with zero manual spreadsheet tracking and instant lead handoff to CRM.",
    metrics: [
      { label: "GA4 Funnel", value: "4 Steps" },
      { label: "CRM Sync", value: "Zapier Auto" },
      { label: "Stats Engine", value: "Lift & p-val" },
    ],
    tags: ["JavaScript", "GA4", "Zapier", "Vercel", "A/B Testing"],
    technologies: ["JavaScript", "GA4", "UTM Tracking", "Zapier", "Vercel"],
    color: "#22d3ee",
    year: "2025",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377",
    thumbnail: "",
    videoUrl: "/videos/leadlift-brag.mp4",
  },
  {
    _id: "debtgraph",
    slug: "debtgraph-explainable-ai-fraud-detection",
    category: "ML & Data",
    title: "DebtGraph — Explainable AI Fraud Detection",
    description:
      "Flags suspicious financial transactions from CSV/Excel uploads using machine learning and graph analytics, with SHAP explanations for every flag across 3,000+ real transactions.",
    longDescription:
      "Built an explainable anomaly and risk detection platform deployed on 3,000+ real company transactions at Krishna Constructions. Ingests messy CSV/Excel ledgers, models entity relationships with NetworkX graph analytics, scores transaction risk via Scikit-learn, and generates human-readable SHAP feature attributions for every flagged entry.",
    challenge:
      "Manual reconciliation across thousands of vendor, expense, and reimbursement rows missed subtle duplicate or high-risk payment patterns, while black-box ML scores couldn't be trusted by finance teams.",
    solution:
      "Combined Scikit-learn anomaly detection with NetworkX transaction graphs and SHAP local explainability inside a React + Node.js + Python web workflow so finance reviewers see exactly why each row was flagged.",
    results:
      "Automated categorization and risk auditing across 3,000+ real company transactions, surfacing actionable payment issues during monthly closes.",
    metrics: [
      { label: "Txns Audited", value: "3,000+" },
      { label: "Explainability", value: "SHAP" },
      { label: "Graph Engine", value: "NetworkX" },
    ],
    tags: ["Python", "Scikit-learn", "SHAP", "React", "Node.js"],
    technologies: ["Python", "Scikit-learn", "SHAP", "NetworkX", "Pandas", "React.js", "Node.js"],
    color: "#38bdf8",
    year: "2025",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377/Debtgraph",
    thumbnail: "",
    videoUrl: "/videos/debtgraph-brag.mp4",
  },
  {
    _id: "vanshi-growth",
    slug: "vanshi-wealth-ai-growth-automation",
    category: "AI & Automation",
    title: "Vanshi Wealth — AI Growth & CRM Pipeline",
    description:
      "Full-funnel MarTech & AI automation system: React/Node site converting ~50K monthly visitors into 10+ qualified leads, 300K monthly ad reach, Zapier→Zoho CRM sync, and n8n OpenAI/Claude content workflows.",
    longDescription:
      "Owned end-to-end digital growth engineering for Vanshi Wealth Pvt. Ltd. Built the high-converting React.js + Node.js web presence, launched and A/B-tested Meta Ads and Google Ads campaigns reaching 300K people/month, eliminated manual CRM entry with Zapier webhook pipelines to Zoho CRM, and automated mutual fund & SIP social posts, carousels, and video scripts via n8n calling OpenAI and Claude APIs.",
    challenge:
      "Lead capture was manual and slow, ad creatives lacked structured CTR/CPL testing, and producing compliant financial-advisory content at scale bottlenecked growth.",
    solution:
      "Architected an automated growth loop: A/B-tested Meta & Google ads → React/Node conversion pages → Zapier webhook sync into Zoho CRM → n8n AI content pipelines using OpenAI & Claude with human-in-the-loop review.",
    results:
      "Scaled monthly reach to 300K people, converted ~50K monthly visitors into 10+ qualified leads/month, and eliminated 100% of manual CRM data entry.",
    metrics: [
      { label: "Monthly Reach", value: "300K" },
      { label: "Monthly Traffic", value: "~50K" },
      { label: "CRM Entry", value: "0 Manual" },
    ],
    tags: ["n8n", "Zapier", "OpenAI API", "Claude API", "Meta Ads", "Zoho CRM"],
    technologies: ["React.js", "Node.js", "n8n", "Zapier", "OpenAI API", "Claude API", "Meta Ads", "Google Ads", "Zoho CRM"],
    color: "#22d3ee",
    year: "2025",
    featured: true,
    liveUrl: "",
    githubUrl: "",
    thumbnail: "",
    videoUrl: "/videos/vanshi-wealth-pipeline-brag.mp4",
  },
  {
    _id: "coresphere",
    slug: "coresphere-multi-tenant-saas-erp",
    category: "Full-Stack SaaS",
    title: "CoreSphere — Multi-Tenant SaaS ERP",
    description:
      "Ongoing capstone TypeScript monorepo enabling multiple companies to share one database safely via tenantId isolation, permission-based RBAC, and decoupled Auth & HR modules.",
    longDescription:
      "Designing and engineering a production-oriented multi-tenant SaaS ERP architecture in a TypeScript monorepo. Enforces strict tenantId query isolation across shared MongoDB collections, granular permission-based RBAC middleware, and cleanly separated authentication and HR domain services.",
    challenge:
      "Multi-tenant SaaS applications risk cross-tenant data leaks and tangled authorization logic when auth and business domain models are tightly coupled.",
    solution:
      "Enforced tenant-scoped repository boundaries via tenantId isolation, decoupled Auth and HR service models in a TypeScript monorepo, and built declarative permission-based RBAC guards.",
    results:
      "Clean, scalable multi-company foundation supporting isolated workspaces, role matrices, and modular HR operations.",
    metrics: [
      { label: "Isolation", value: "tenantId" },
      { label: "Security", value: "RBAC" },
      { label: "Architecture", value: "TS Monorepo" },
    ],
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "RBAC"],
    technologies: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    color: "#38bdf8",
    year: "2026",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377",
    thumbnail: "",
    videoUrl: "/videos/coresphere-brag.mp4",
  },
  {
    _id: "transitops",
    slug: "transitops-mern-fleet-platform",
    category: "Full-Stack SaaS",
    title: "TransitOps — MERN Fleet-Ops Platform",
    description:
      "Full-stack fleet operations dashboard built on the MERN stack with JWT authentication, role-based access control, and live operational KPI tracking.",
    longDescription:
      "Engineered a centralized fleet management platform allowing dispatchers, managers, and operators to monitor vehicles, routes, and operational KPIs under strict JWT + RBAC access policies.",
    challenge:
      "Operational teams needed role-scoped visibility into fleet metrics without exposing administrative controls across user tiers.",
    solution:
      "Implemented stateless JWT session authentication, role-based API middleware in Express.js, and responsive KPI dashboards in React.",
    results:
      "Unified fleet tracking and role-governed operations into a single responsive web console.",
    metrics: [
      { label: "Auth", value: "JWT + RBAC" },
      { label: "Stack", value: "MERN" },
      { label: "Views", value: "KPI Dashboards" },
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "REST APIs"],
    color: "#22d3ee",
    year: "2025",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377/TransitOps",
    thumbnail: "",
    videoUrl: "/videos/transitops-brag.mp4",
  },
  {
    _id: "funddesk-ai",
    slug: "funddesk-ai-mutual-fund-rag-agent",
    category: "AI & Automation",
    title: "FundDesk_ai — Mutual Fund RAG Agent",
    description:
      "Python RAG support agent for mutual fund investors built with strict guardrails, grounded citation answers, and automated financial-advice refusal.",
    longDescription:
      "Engineered a safety-first Retrieval-Augmented Generation (RAG) assistant tailored for mutual fund investor support. Enforces strict document grounding, schema validation, and regulatory advice-refusal boundaries.",
    challenge:
      "Unconstrained LLM chatbots hallucinate NAV figures or cross into unlicensed financial advice when answering investor support queries.",
    solution:
      "Implemented retrieval-grounded context injection with deterministic guardrail classifiers and refusal fallbacks in Python.",
    results:
      "Delivered traceable, hallucination-resistant answers across mutual fund FAQs and investor documentation.",
    metrics: [
      { label: "Architecture", value: "Guardrailed RAG" },
      { label: "Language", value: "Python" },
      { label: "Domain", value: "FinTech Support" },
    ],
    tags: ["Python", "RAG", "LLM Guardrails", "AI Agent"],
    technologies: ["Python", "RAG", "LLMs", "OpenAI API"],
    color: "#22d3ee",
    year: "2026",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377/FundDesk_ai",
    thumbnail: "",
    videoUrl: "/videos/funddesk-ai-brag.mp4",
  },
  {
    _id: "speak-studio",
    slug: "speak-studio-ai-voice-coach",
    category: "AI & Automation",
    title: "Speak Studio — AI Voice Call Coach",
    description:
      "Interactive AI voice conversation web studio enabling realistic spoken English and interview practice sessions with instant AI feedback.",
    longDescription:
      "Built a conversational voice-call training studio simulating realistic workplace and interview dialogues so learners practise spoken English with confidence.",
    challenge:
      "Text-only language apps fail to build real-time conversational fluency and confidence under realistic call pacing.",
    solution:
      "Designed a responsive web call UI coupled with AI dialogue prompts for low-latency spoken rehearsal.",
    results:
      "Created an accessible browser-first speaking studio hosted with open-source code on GitHub.",
    metrics: [
      { label: "Mode", value: "AI Voice Calls" },
      { label: "UI", value: "Interactive Studio" },
      { label: "Source", value: "Open Source" },
    ],
    tags: ["AI Voice", "HTML/JS", "Conversational AI", "Web App"],
    technologies: ["HTML", "JavaScript", "AI Voice", "Web Audio"],
    color: "#a78bfa",
    year: "2026",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377/speak-studio",
    thumbnail: "",
    videoUrl: "",
  },
  {
    _id: "twiggygenie",
    slug: "twiggygenie-typescript-automation",
    category: "Full-Stack SaaS",
    title: "TwiggyGenie — TypeScript Product Build",
    description:
      "TypeScript web & AI product engineering project showcasing clean modular typing, component architecture, and GitHub CI-ready structure.",
    longDescription:
      "Open-source TypeScript engineering repository structured for rapid iteration, strict typing, and production deployment.",
    challenge:
      "Rapidly prototyping product features while maintaining strict type safety across frontend and workflow logic.",
    solution:
      "Structured a strongly typed TypeScript workspace designed for fast deployment and maintainable extensions.",
    results:
      "Published open-source codebase on GitHub with modular TypeScript architecture.",
    metrics: [
      { label: "Stack", value: "TypeScript" },
      { label: "Repo", value: "GitHub Public" },
    ],
    tags: ["TypeScript", "React.js", "Product Engineering"],
    technologies: ["TypeScript", "JavaScript", "Git"],
    color: "#38bdf8",
    year: "2026",
    featured: false,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377/TwiggyGenie",
    thumbnail: "",
    videoUrl: "/videos/twiggy-genie-brag.mp4",
  },
  {
    _id: "client-websites",
    slug: "triton-hub-and-shubham-enterprise",
    category: "Client Websites",
    title: "Triton Hub & Shubham Enterprise",
    description:
      "Delivered 2+ live commercial business websites end-to-end — Triton Hub (export) and Shubham Enterprise (corporate) — built for speed, responsiveness, and lead capture.",
    longDescription:
      "Designed, developed, and deployed client-ready business websites from wireframes in Figma to production hosting. Tailored information architecture, mobile responsiveness, inquiry workflows, and brand presentation for export and corporate audiences.",
    challenge:
      "Traditional B2B and export businesses needed credible, fast-loading digital storefronts capable of converting international and corporate visitors into direct inquiries.",
    solution:
      "Crafted responsive, SEO-ready React & Tailwind interfaces with clear product/service showcases and friction-free inquiry forms.",
    results:
      "Shipped 2+ live production business websites on schedule with end-to-end client ownership.",
    metrics: [
      { label: "Sites Shipped", value: "2+ Live" },
      { label: "Clients", value: "B2B / Export" },
      { label: "Delivery", value: "End-to-End" },
    ],
    tags: ["React.js", "Tailwind CSS", "Figma", "Vercel", "SEO"],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Figma", "Vercel"],
    color: "#38bdf8",
    year: "2024",
    featured: true,
    liveUrl: "",
    githubUrl: "https://github.com/AnandhuAnil14377",
    thumbnail: "",
    videoUrl: "",
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: "Sept 2025 – Present",
    role: "Digital Marketing Consultant (Part-time)",
    company: "Vanshi Wealth Pvt. Ltd.",
    color: "#22d3ee",
    highlights: [
      "Generated 10+ qualified leads/month from ~50K monthly visitors by building the company website (React.js, Node.js) and driving Meta Ads & Google Ads traffic.",
      "Grew monthly reach to 300K people for a financial-advisory brand by A/B testing ad creatives & headlines and scaling top CTR and CPL variants.",
      "Eliminated manual lead data entry by syncing every website lead to Zoho CRM automatically via Zapier webhook workflows.",
      "Scaled content output across posts, carousels, and video scripts by building n8n AI workflows calling OpenAI & Claude APIs for human review.",
    ],
    tags: ["React.js", "Node.js", "Meta Ads", "Google Ads", "Zapier", "Zoho CRM", "n8n", "OpenAI", "Claude"],
  },
  {
    period: "Aug 2024 – Present",
    role: "Finance Operations & Digital Systems Support (Part-time)",
    company: "Krishna Constructions",
    color: "#38bdf8",
    highlights: [
      "Maintained monthly financial reporting accuracy across 1,000+ expense, vendor, invoice, and reimbursement records through structured reconciliation.",
      "Automated categorization and risk checks for 3,000+ company transactions, surfacing real payment issues by building DebtGraph (Python, Scikit-learn, SHAP).",
    ],
    tags: ["Python", "Scikit-learn", "SHAP", "NetworkX", "Finance Ops", "Automation"],
  },
  {
    period: "Jul 2023 – Present",
    role: "Freelance Web Developer (Project-based)",
    company: "Self-employed",
    color: "#22d3ee",
    highlights: [
      "Delivered 2+ live business websites, including Triton Hub (export) and Shubham Enterprise (corporate), designing and building responsive client-ready sites end-to-end.",
    ],
    tags: ["JavaScript", "React.js", "Tailwind CSS", "Figma", "Vercel"],
  },
];

export const EDUCATION_ITEMS = [
  {
    period: "Expected Apr 2027",
    degree: "Master of Computer Applications (MCA)",
    institution: "GLS University",
    score: "CGPA: 7.79",
    color: "#22d3ee",
    notes: "Graduate focus on multi-tenant SaaS architectures, AI engineering, and scalable systems.",
  },
  {
    period: "Apr 2025",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "GLS University",
    score: "CGPA: 7.63",
    color: "#38bdf8",
    notes: "Core computer science foundations, full-stack web engineering, and Coding Ninjas Club leadership.",
  },
];

export const ACHIEVEMENTS_LIST = [
  {
    title: "Odoo Hackathon 2026",
    subtitle: "Hackathon Builder",
    description:
      "Competed in Odoo Hackathon 2026, shipping rapid full-stack business software under tight sprint constraints.",
    color: "#22d3ee",
  },
  {
    title: "Social Media Lead — Coding Ninjas Club",
    subtitle: "Campus Tech Leadership (2024)",
    description:
      "Led digital storytelling, campaign creatives, and community engagement for the Coding Ninjas University chapter.",
    color: "#38bdf8",
  },
  {
    title: "NPTEL: DSA in Python",
    subtitle: "Certified (2024)",
    description:
      "Completed NPTEL certification in Data Structures and Algorithms in Python, strengthening algorithmic problem solving.",
    color: "#22d3ee",
  },
  {
    title: "300K+ Monthly Reach & 3,000+ ML Audits",
    subtitle: "Production Growth & AI Impact",
    description:
      "Combined paid acquisition, CRM webhook automation, and explainable ML systems across real fintech and enterprise ops.",
    color: "#38bdf8",
  },
];

export const SKILL_PILLARS = [
  {
    category: "AI & Automation",
    color: "#22d3ee",
    skills: [
      { name: "OpenAI & Claude APIs", level: 92 },
      { name: "n8n & AI Agents", level: 90 },
      { name: "Zapier & Webhooks", level: 92 },
      { name: "Gemini API & LangChain", level: 85 },
      { name: "Prompt Engineering", level: 90 },
    ],
    tools: ["OpenAI API", "Claude API", "Gemini API", "n8n", "Zapier", "LangChain", "Webhooks"],
  },
  {
    category: "Growth & MarTech",
    color: "#38bdf8",
    skills: [
      { name: "Meta & Google Ads", level: 88 },
      { name: "GA4 & UTM Tracking", level: 90 },
      { name: "A/B Testing & Funnels", level: 91 },
      { name: "Zoho CRM Automation", level: 88 },
      { name: "CTR & CPL Optimization", level: 87 },
    ],
    tools: ["Meta Ads Manager", "Google Ads", "GA4", "A/B Testing", "Zoho CRM", "UTM Tracking"],
  },
  {
    category: "Engineering & ML",
    color: "#22d3ee",
    skills: [
      { name: "React.js / TypeScript / JS", level: 90 },
      { name: "Node.js / Express / REST", level: 88 },
      { name: "Python / Scikit-learn / SHAP", level: 85 },
      { name: "MongoDB / PostgreSQL / SQL", level: 84 },
      { name: "Tailwind CSS / Figma", level: 88 },
    ],
    tools: ["TypeScript", "Python", "React.js", "Node.js", "MongoDB", "PostgreSQL", "Scikit-learn", "SHAP", "NetworkX", "Git", "Vercel", "Figma"],
  },
  {
    category: "Video Editing & Design",
    color: "#a78bfa",
    skills: [
      { name: "Premiere Pro & CapCut Cuts", level: 92 },
      { name: "VN Rhythm & Mobile Reels", level: 93 },
      { name: "After Effects & DaVinci LUTs", level: 86 },
      { name: "Canva Carousels & Ad Creatives", level: 94 },
      { name: "Affinity Vector & Retouching", level: 88 },
    ],
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "VN", "Affinity", "Canva"],
  },
];

export const FALLBACK_REELS = [
  {
    _id: "reel-range-rover",
    title: "Range Rover PPF — Cinematic Voiceover",
    category: "Automotive",
    duration: "0:46",
    videoUrl: "/portfolio-videos/range-rover-ppf-cinematic.mp4",
    thumbnailUrl: "/portfolio-thumbs/range-rover-ppf-cinematic.jpg",
    tags: ["DaVinci LUT", "Voiceover", "Automotive"],
    description:
      "Cinematic paint-protection commercial edit featuring layered sound design, speed ramps, and moody highlights.",
    color: "#22d3ee",
    views: "Cinematic",
    motionPreset: "wave",
  },
  {
    _id: "reel-ramdev-anchor",
    title: "Ramdev Car Crafters — Anchor Reel",
    category: "Automotive",
    duration: "0:40",
    videoUrl: "/portfolio-videos/ramdev-car-crafters-anchor.mp4",
    thumbnailUrl: "/portfolio-thumbs/ramdev-car-crafters-anchor.jpg",
    tags: ["Premiere Pro", "Anchor Cut", "Reels"],
    description:
      "High-retention anchor-led studio walkaround reel tailored for local automotive lead generation.",
    color: "#38bdf8",
    views: "Studio Cut",
    motionPreset: "pulse-bars",
  },
  {
    _id: "reel-ramdev-ppf",
    title: "Ramdev Car Crafters — PPF Install Process",
    category: "Automotive",
    duration: "0:50",
    videoUrl: "/portfolio-videos/reel-4726.mp4",
    thumbnailUrl: "/portfolio-thumbs/reel-4726.jpg",
    tags: ["CapCut", "Shop Floor", "Process Reel"],
    description:
      "Behind-the-scenes craft sequence showcasing workshop detailing and high-trust proof overlays.",
    color: "#2dd4bf",
    views: "Auto Craft",
    motionPreset: "grid-scan",
  },
  {
    _id: "reel-verna-beat",
    title: "Hyundai Verna — Rapid Beat Reel",
    category: "Automotive",
    duration: "0:13",
    videoUrl: "/portfolio-videos/verna-reel.mp4",
    thumbnailUrl: "/portfolio-thumbs/verna-reel.jpg",
    tags: ["VN Editor", "Speed Ramp", "Beat Sync"],
    description:
      "Punchy 13-second rhythm-cut automotive teaser synced to audio transients for maximum replay rate.",
    color: "#a78bfa",
    views: "Fast Cut",
    motionPreset: "kinetic",
  },
  {
    _id: "reel-verna-outdoor",
    title: "Hyundai Verna — Outdoor Cinematic Cut",
    category: "Automotive",
    duration: "0:29",
    videoUrl: "/portfolio-videos/reel-5073.mp4",
    thumbnailUrl: "/portfolio-thumbs/reel-5073.jpg",
    tags: ["Automotive", "Rolling Shots", "Color Grade"],
    description:
      "Cockpit startup and highway rolling shots edited with crisp tonal balance and ambient SFX.",
    color: "#22d3ee",
    views: "Auto Edit",
    motionPreset: "orbit",
  },
  {
    _id: "reel-rami-story",
    title: "Rami Brothers — Brand Story Edit V2",
    category: "Commercial",
    duration: "0:58",
    videoUrl: "/portfolio-videos/rami-brothers-story-v2.mp4",
    thumbnailUrl: "/portfolio-thumbs/rami-brothers-story-v2.jpg",
    tags: ["Storytelling", "Brand Film", "Reels"],
    description:
      "Narrative-driven brand story reel paced for organic audience connection and brand recall.",
    color: "#38bdf8",
    views: "Brand Film",
    motionPreset: "ui-cards",
  },
  {
    _id: "reel-rami-xmas",
    title: "Rami Brothers — Festive Christmas Reel",
    category: "Commercial",
    duration: "0:40",
    videoUrl: "/portfolio-videos/rami-brothers-christmas.mp4",
    thumbnailUrl: "/portfolio-thumbs/rami-brothers-christmas.jpg",
    tags: ["Campaign", "Seasonal", "Premiere Pro"],
    description:
      "Warm seasonal commercial cut blending festive lighting, text graphics, and upbeat pacing.",
    color: "#f59e0b",
    views: "Campaign",
    motionPreset: "pulse-bars",
  },
  {
    _id: "reel-chrono-spec",
    title: "Chronograph Timepiece — Noir Macro Reel",
    category: "Commercial",
    duration: "0:32",
    videoUrl: "/portfolio-videos/reel-2132.mp4",
    thumbnailUrl: "/portfolio-thumbs/reel-2132.jpg",
    tags: ["Luxury", "Product Film", "Noir LUT"],
    description:
      "Low-key studio lighting watch reel emphasizing metallic highlights and smooth macro reveals.",
    color: "#a78bfa",
    views: "Luxury Spec",
    motionPreset: "morph",
  },
  {
    _id: "reel-crafty-anchor",
    title: "Social Crafty Corner — Anchor Reel",
    category: "Brand & Social",
    duration: "0:43",
    videoUrl: "/portfolio-videos/social-crafty-anchor.mp4",
    thumbnailUrl: "/portfolio-thumbs/social-crafty-anchor.jpg",
    tags: ["Anchor Format", "Canva + CapCut", "Social"],
    description:
      "Creator-led intro hook with kinetic subtitles and clean visual transitions for high retention.",
    color: "#22d3ee",
    views: "Creator Cut",
    motionPreset: "kinetic",
  },
  {
    _id: "reel-crafty-day01",
    title: "Social Crafty Corner — Day 01 Launch",
    category: "Brand & Social",
    duration: "0:29",
    videoUrl: "/portfolio-videos/social-crafty-day01.mp4",
    thumbnailUrl: "/portfolio-thumbs/social-crafty-day01.jpg",
    tags: ["Launch Reel", "VN Editor", "Captions"],
    description:
      "Day-one launch announcement cut structured around fast visual hooks and punchy CTA pacing.",
    color: "#38bdf8",
    views: "Launch Cut",
    motionPreset: "wave",
  },
  {
    _id: "reel-vanshi-teaser",
    title: "Brand Identity Intro — Kinetic Teaser",
    category: "Fintech",
    duration: "0:12",
    videoUrl: "/portfolio-videos/introducing-teaser.mp4",
    thumbnailUrl: "/portfolio-thumbs/introducing-teaser.jpg",
    tags: ["After Effects", "Brand Reveal", "Minimal"],
    description:
      "Minimalist motion logo reveal designed for fintech social intros and campaign openers.",
    color: "#2dd4bf",
    views: "Brand Intro",
    motionPreset: "orbit",
  },
  {
    _id: "reel-bliss-events",
    title: "Bliss Events — Haldi Setup & BTS Reel",
    category: "Events",
    duration: "0:45",
    videoUrl: "/portfolio-videos/reel-4188.mp4",
    thumbnailUrl: "/portfolio-thumbs/reel-4188.jpg",
    tags: ["Event Production", "BTS", "Transition Cut"],
    description:
      "Venue transformation montage capturing decor rigging to vibrant celebratory setup.",
    color: "#a78bfa",
    views: "Event BTS",
    motionPreset: "grid-scan",
  },
  {
    _id: "reel-kala-ghoda",
    title: "Kala Ghoda Arts Festival — Recap Cut",
    category: "Events",
    duration: "0:24",
    videoUrl: "/portfolio-videos/reel-2131.mp4",
    thumbnailUrl: "/portfolio-thumbs/reel-2131.jpg",
    tags: ["Festival Recap", "Handheld", "VN Editor"],
    description:
      "Street art and crowd energy highlights stitched into a snappy cultural festival recap.",
    color: "#22d3ee",
    views: "Festival",
    motionPreset: "pulse-bars",
  },
];

export const FALLBACK_MOTION = [
  {
    _id: "brag-leadlift",
    title: "LeadLift — Growth Experiment Brag Reel",
    type: "Brag Reel",
    category: "Motion",
    description:
      "Product showcase reel highlighting self-experimenting A/B landing variants, 4-step GA4 funnel tracking, and two-proportion z-test winner selection.",
    tags: ["GA4", "A/B Testing", "Product Reel"],
    color: "#22d3ee",
    duration: "0:24",
    videoUrl: "/videos/leadlift-brag.mp4",
    motionPreset: "grid-scan",
  },
  {
    _id: "brag-vanshi",
    title: "Vanshi Wealth — AI Growth Pipeline Reel",
    type: "Brag Reel",
    category: "Motion",
    description:
      "System showcase reel detailing 300K monthly ad reach, React/Node conversion pages, Zapier→Zoho CRM sync, and n8n OpenAI/Claude content workflows.",
    tags: ["n8n", "MarTech", "AI Growth"],
    color: "#38bdf8",
    duration: "0:26",
    videoUrl: "/videos/vanshi-wealth-pipeline-brag.mp4",
    motionPreset: "pulse-bars",
  },
  {
    _id: "brag-debtgraph",
    title: "DebtGraph — Fraud Detection Brag Reel",
    type: "Brag Reel",
    category: "Motion",
    description:
      "Product showcase reel demonstrating NetworkX transaction graphs, Isolation Forest anomaly detection, and SHAP explainability across 3,000+ ledgers.",
    tags: ["Python", "SHAP", "Product Reel"],
    color: "#38bdf8",
    duration: "0:25",
    videoUrl: "/videos/debtgraph-brag.mp4",
    motionPreset: "orbit",
  },
  {
    _id: "brag-funddesk",
    title: "FundDesk_ai — RAG Support Agent Reel",
    type: "Brag Reel",
    category: "Motion",
    description:
      "Motion showcase for a guardrailed mutual fund investor RAG assistant with grounded citations and advice-refusal safety layers.",
    tags: ["Python", "RAG", "AI Demo"],
    color: "#22d3ee",
    duration: "0:24",
    videoUrl: "/videos/funddesk-ai-brag.mp4",
    motionPreset: "ui-cards",
  },
  {
    _id: "brag-coresphere",
    title: "CoreSphere — Multi-Tenant SaaS ERP Reel",
    type: "Brag Reel",
    category: "Motion",
    description:
      "System architecture reel highlighting tenantId collection isolation, permission-based RBAC middleware, and modular Auth + HR services.",
    tags: ["TypeScript", "SaaS", "Architecture"],
    color: "#a78bfa",
    duration: "0:26",
    videoUrl: "/videos/coresphere-brag.mp4",
    motionPreset: "grid-scan",
  },
  {
    _id: "brag-transitops",
    title: "TransitOps — Fleet Operations Showcase",
    type: "Brag Reel",
    category: "Motion",
    description:
      "Dashboard motion reel illustrating live fleet route tracking, dispatcher KPI telemetry, and JWT role-scoped operations.",
    tags: ["MERN", "Dashboards", "Showcase"],
    color: "#2dd4bf",
    duration: "0:25",
    videoUrl: "/videos/transitops-brag.mp4",
    motionPreset: "pulse-bars",
  },
  {
    _id: "brag-twiggygenie",
    title: "TwiggyGenie — TypeScript Product Reel",
    type: "Brag Reel",
    category: "Motion",
    description:
      "Product explainer reel showcasing clean modular TypeScript UI engineering and rapid automation flows.",
    tags: ["TypeScript", "Product", "Motion"],
    color: "#38bdf8",
    duration: "0:22",
    videoUrl: "/videos/twiggy-genie-brag.mp4",
    motionPreset: "wave",
  },
  {
    _id: "m-fintech-explainer",
    title: "Global Finance — 2D Explainer Motion",
    type: "UI Motion",
    category: "Motion",
    description:
      "Full 2D kinetic explainer film featuring vector iconography, smooth camera transitions, and structured visual storytelling.",
    tags: ["Explainer", "After Effects", "Motion Graphics"],
    color: "#38bdf8",
    duration: "2:23",
    videoUrl: "/portfolio-videos/feature-showreel-film.mp4",
    motionPreset: "ui-cards",
  },
  {
    _id: "m-verna-widescreen",
    title: "Hyundai Verna — Widescreen Rolling Sequence",
    type: "Data Motion",
    category: "Motion",
    description:
      "Landscape 16:9 automotive visual sequence graded for dynamic lighting and clean cut rhythm.",
    tags: ["DaVinci Resolve", "Automotive", "16:9"],
    color: "#a78bfa",
    duration: "0:23",
    videoUrl: "/portfolio-videos/verna-clips.mp4",
    motionPreset: "wave",
  },
  {
    _id: "m-logo-reveal",
    title: "Brand Identity Logo Reveal",
    type: "Logo Animation",
    category: "Motion",
    description:
      "Custom dark obsidian animated brand emblem sequence built with timed opacity, glow flares, and clean kinetic framing.",
    tags: ["Logo Reveal", "Branding", "After Effects"],
    color: "#22d3ee",
    duration: "0:12",
    videoUrl: "/logo-reveal.MP4",
    motionPreset: "kinetic",
  },
  {
    _id: "m5",
    title: "n8n + LLM Content Pipeline",
    type: "AI Workflow",
    category: "Motion",
    description:
      "Automated workflow calling OpenAI & Claude APIs to draft posts, carousels, and video scripts for human review.",
    tags: ["n8n", "OpenAI API", "Claude API"],
    color: "#22d3ee",
    duration: "Auto",
    motionPreset: "grid-scan",
  },
  {
    _id: "m6",
    title: "A/B Statistical Winner Engine",
    type: "Typography",
    category: "Motion",
    description:
      "Real-time lift & p-value telemetry UI for LeadLift variant comparison across Meta & Google paid traffic.",
    tags: ["GA4", "A/B Testing", "JavaScript"],
    color: "#38bdf8",
    duration: "Live",
    motionPreset: "kinetic",
  },
];

export const DISCIPLINE_TO_PROJECT_CATEGORY = {
  ai: "AI & Automation",
  growth: "Growth & MarTech",
  saas: "Full-Stack SaaS",
  ml: "ML & Data",
  web: "Client Websites",
};
