"use client";

import {
  SiOpenai,
  SiAnthropic,
  SiGooglegemini,
  SiZapier,
  SiLangchain,
  SiMeta,
  SiGoogleads,
  SiGoogleanalytics,
  SiZoho,
  SiWhatsapp,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiFastapi,
  SiScikitlearn,
  SiPandas,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiGithub,
  SiVercel,
  SiDavinciresolve,
  SiFramer,
  SiCanva,
  SiAffinity,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

function N8nLogo({ size = 18, color = "#EA4B71" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="5" cy="12" r="2.3" stroke={color} strokeWidth="1.9" />
      <circle cx="11.5" cy="6.5" r="2.3" stroke={color} strokeWidth="1.9" />
      <circle cx="11.5" cy="17.5" r="2.3" stroke={color} strokeWidth="1.9" />
      <circle cx="19" cy="12" r="2.3" stroke={color} strokeWidth="1.9" />
      <path
        d="M7 10.7L9.7 8M7 13.3L9.7 16M13.5 8L17 10.7M13.5 16L17 13.3"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AdobeBadge({ code, bg, border, text, size = 18 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[4px] border font-mono-hud font-bold leading-none select-none"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, Math.round(size * 0.5)),
        background: bg,
        borderColor: border,
        color: text,
      }}
    >
      {code}
    </span>
  );
}

function NetworkGraphMark({ size = 18, color = "#38bdf8" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6" cy="7" r="2.2" fill={color} />
      <circle cx="18" cy="7" r="2.2" fill="#22d3ee" />
      <circle cx="12" cy="18" r="2.4" fill="#a78bfa" />
      <path d="M7.8 8.3L11 16M16.2 8.3L13 16M8.2 7H15.8" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function CapCutMark({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 7.5C5 6.4 5.9 5.5 7 5.5H13.5L19 9.5V8L7.5 16.5H17C18.1 16.5 19 15.6 19 14.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 16.5C5 17.6 5.9 18.5 7 18.5H13.5L19 14.5"
        stroke="#22D3EE"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VnMark({ size = 18 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[5px] font-black tracking-tighter select-none"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, Math.round(size * 0.48)),
        background: "linear-gradient(135deg, #F59E0B, #FBBF24)",
        color: "#090D12",
      }}
    >
      VN
    </span>
  );
}

const REGISTRY = {
  "OpenAI API": { icon: SiOpenai, color: "#10A37F", category: "AI", role: "Agents, RAG & Content" },
  OpenAI: { icon: SiOpenai, color: "#10A37F", category: "AI", role: "Agents, RAG & Content" },
  "Claude API": { icon: SiAnthropic, color: "#D97757", category: "AI", role: "Reasoning & Copy Loops" },
  Claude: { icon: SiAnthropic, color: "#D97757", category: "AI", role: "Reasoning & Copy Loops" },
  "Gemini API": { icon: SiGooglegemini, color: "#38BDF8", category: "AI", role: "Multimodal AI Flows" },
  n8n: { custom: (s) => <N8nLogo size={s} color="#EA4B71" />, color: "#EA4B71", category: "AI", role: "Autonomous Workflows" },
  Zapier: { icon: SiZapier, color: "#FF4F00", category: "AI", role: "Zero-Manual CRM Sync" },
  LangChain: { icon: SiLangchain, color: "#22D3EE", category: "AI", role: "RAG & Tool Chains" },
  Webhooks: { custom: (s) => <NetworkGraphMark size={s} color="#22D3EE" />, color: "#22D3EE", category: "AI", role: "Real-Time Event Hooks" },

  "Meta Ads Manager": { icon: SiMeta, color: "#0081FB", category: "Growth", role: "300K Reach Campaigns" },
  "Meta Ads": { icon: SiMeta, color: "#0081FB", category: "Growth", role: "300K Reach Campaigns" },
  "Google Ads": { icon: SiGoogleads, color: "#FBBC05", category: "Growth", role: "Search & High-Intent" },
  GA4: { icon: SiGoogleanalytics, color: "#E37400", category: "Growth", role: "4-Step Funnel Attribution" },
  "Zoho CRM": { icon: SiZoho, color: "#E42527", category: "Growth", role: "Automated Lead Routing" },
  WhatsApp: { icon: SiWhatsapp, color: "#25D366", category: "Growth", role: "Instant Lead Follow-Up" },
  "A/B Testing": { custom: (s) => <NetworkGraphMark size={s} color="#38BDF8" />, color: "#38BDF8", category: "Growth", role: "Lift & p-Value CRO" },
  "UTM Tracking": { icon: SiGoogleanalytics, color: "#F59E0B", category: "Growth", role: "Source Attribution" },

  TypeScript: { icon: SiTypescript, color: "#3178C6", category: "Engineering", role: "Type-Safe SaaS Monorepo" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E", category: "Engineering", role: "Interactive Apps & Tracking" },
  "React.js": { icon: SiReact, color: "#61DAFB", category: "Engineering", role: "Modern Component UI" },
  React: { icon: SiReact, color: "#61DAFB", category: "Engineering", role: "Modern Component UI" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF", category: "Engineering", role: "SSR & Full-Stack Web" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E", category: "Engineering", role: "APIs & Backend Services" },
  "Express.js": { icon: SiExpress, color: "#E2E8F0", category: "Engineering", role: "REST & RBAC Middleware" },
  Python: { icon: SiPython, color: "#3776AB", category: "Engineering", role: "ML, RAG & Data Systems" },
  FastAPI: { icon: SiFastapi, color: "#009688", category: "Engineering", role: "Low-Latency AI APIs" },
  "Scikit-learn": { icon: SiScikitlearn, color: "#F7931E", category: "Engineering", role: "Anomaly & Fraud Models" },
  SHAP: { custom: (s) => <NetworkGraphMark size={s} color="#22D3EE" />, color: "#22D3EE", category: "Engineering", role: "Explainable AI Attributions" },
  NetworkX: { custom: (s) => <NetworkGraphMark size={s} color="#38BDF8" />, color: "#38BDF8", category: "Engineering", role: "Transaction Graph Analytics" },
  Pandas: { icon: SiPandas, color: "#A78BFA", category: "Engineering", role: "Ledger Reconciliation" },
  MongoDB: { icon: SiMongodb, color: "#47A248", category: "Engineering", role: "Multi-Tenant Data Store" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1", category: "Engineering", role: "Relational Data Systems" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4", category: "Engineering", role: "Design Systems & UI" },
  Figma: { icon: SiFigma, color: "#F24E1E", category: "Engineering", role: "UI Wireframes & Prototypes" },
  Git: { icon: SiGit, color: "#F05032", category: "Engineering", role: "Version Control" },
  GitHub: { icon: SiGithub, color: "#FFFFFF", category: "Engineering", role: "Open-Source Repositories" },
  Vercel: { icon: SiVercel, color: "#FFFFFF", category: "Engineering", role: "Edge & Web Deployment" },
  Framer: { icon: SiFramer, color: "#0055FF", category: "Engineering", role: "Motion Interfaces" },

  "Premiere Pro": {
    custom: (s) => <AdobeBadge code="Pr" bg="#1E1338" border="#9999FF" text="#C4B5FD" size={s} />,
    color: "#9999FF",
    category: "Editing",
    role: "Narrative & Ad Cuts",
  },
  "After Effects": {
    custom: (s) => <AdobeBadge code="Ae" bg="#17163B" border="#CF96FD" text="#DDD6FE" size={s} />,
    color: "#CF96FD",
    category: "Editing",
    role: "Keyframe Motion & HUDs",
  },
  "DaVinci Resolve": {
    icon: SiDavinciresolve,
    color: "#2DD4BF",
    category: "Editing",
    role: "Color Grading & LUTs",
  },
  CapCut: {
    custom: (s) => <CapCutMark size={s} />,
    color: "#22D3EE",
    category: "Editing",
    role: "Fast Reels, Keyframes & Captions",
  },
  VN: {
    custom: (s) => <VnMark size={s} />,
    color: "#FBBF24",
    category: "Editing",
    role: "Beat-Sync Rhythm Cuts & Speed Ramps",
  },
  Affinity: {
    icon: SiAffinity,
    color: "#38BDF8",
    category: "Editing",
    role: "Vector Assets & Photo Retouching",
  },
  Canva: {
    icon: SiCanva,
    color: "#00C4CC",
    category: "Editing",
    role: "Social Carousels & Ad Templates",
  },
  LinkedIn: { icon: FaLinkedin, color: "#0A66C2", category: "Social", role: "Professional Network" },
};

export function getToolMeta(name) {
  return REGISTRY[name] || { color: "#22D3EE", category: "Tech", role: "Production Stack" };
}

export function RealBrandLogo({ name, size = 18, className = "" }) {
  const entry = REGISTRY[name];
  if (entry?.custom) {
    return <span className={`inline-flex items-center justify-center flex-shrink-0 ${className}`}>{entry.custom(size)}</span>;
  }
  if (entry?.icon) {
    const Icon = entry.icon;
    return <Icon size={size} style={{ color: entry.color }} className={`flex-shrink-0 ${className}`} aria-hidden="true" />;
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded border border-cyan-400/35 bg-cyan-500/10 font-mono-hud font-bold text-cyan-300 flex-shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, Math.round(size * 0.45)) }}
    >
      {String(name || "T").slice(0, 2).toUpperCase()}
    </span>
  );
}

export const ABOUT_LOGO_SHOWCASE = [
  { name: "OpenAI API", skill: "OpenAI API" },
  { name: "Claude API", skill: "Claude API" },
  { name: "Gemini API", skill: "Gemini API" },
  { name: "n8n", skill: "n8n" },
  { name: "Zapier", skill: "Zapier" },
  { name: "Meta Ads Manager", skill: "Meta Ads" },
  { name: "Google Ads", skill: "Google Ads" },
  { name: "GA4", skill: "GA4" },
  { name: "Zoho CRM", skill: "Zoho CRM" },
  { name: "React.js", skill: "React.js" },
  { name: "Next.js", skill: "React" },
  { name: "TypeScript", skill: "TypeScript" },
  { name: "Python", skill: "Python" },
  { name: "FastAPI", skill: "Python" },
  { name: "Scikit-learn", skill: "Scikit-learn" },
  { name: "Node.js", skill: "Node.js" },
  { name: "MongoDB", skill: "MongoDB" },
  { name: "PostgreSQL", skill: "PostgreSQL" },
  { name: "Figma", skill: "Figma" },
  { name: "Premiere Pro", skill: "Video" },
  { name: "After Effects", skill: "Motion" },
  { name: "DaVinci Resolve", skill: "Color" },
  { name: "CapCut", skill: "Video" },
  { name: "VN", skill: "Video" },
  { name: "Affinity", skill: "Figma" },
  { name: "Canva", skill: "Figma" },
  { name: "GitHub", skill: "Git" },
  { name: "Vercel", skill: "Vercel" },
];
