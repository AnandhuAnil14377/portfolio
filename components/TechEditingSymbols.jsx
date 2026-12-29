"use client";

import { motion } from "framer-motion";

/**
 * Shared animated brand logos & symbols representing both
 * Software / AI Engineering and Video Editing / Motion Post-Production.
 */
export const TECH_AND_EDITING_LOGOS = [
  {
    id: "nextjs",
    name: "Next.js / React",
    short: "</>",
    category: "tech",
    color: "#22d3ee",
    target: "command-center",
    desc: "Full-Stack Web Apps",
  },
  {
    id: "python",
    name: "Python & ML",
    short: "Py",
    category: "tech",
    color: "#38bdf8",
    target: "command-center",
    desc: "SHAP · FastAPI · AI",
  },
  {
    id: "n8n",
    name: "n8n & LLM Agents",
    short: "n8n",
    category: "tech",
    color: "#67e8f9",
    target: "studio",
    desc: "Autonomous Pipelines",
  },
  {
    id: "premiere",
    name: "Premiere Pro",
    short: "Pr",
    category: "editing",
    color: "#a78bfa",
    target: "studio",
    desc: "Narrative & Ad Cuts",
  },
  {
    id: "aftereffects",
    name: "After Effects",
    short: "Ae",
    category: "editing",
    color: "#818cf8",
    target: "studio",
    desc: "HUD & Keyframe Motion",
  },
  {
    id: "davinci",
    name: "DaVinci Resolve",
    short: "◈",
    category: "editing",
    color: "#2dd4bf",
    target: "studio",
    desc: "Color Grading & LUTs",
  },
  {
    id: "capcut",
    name: "CapCut",
    short: "CC",
    category: "editing",
    color: "#22d3ee",
    target: "studio",
    desc: "Reels & Auto-Captions",
  },
  {
    id: "vn",
    name: "VN Editor",
    short: "VN",
    category: "editing",
    color: "#fbbf24",
    target: "studio",
    desc: "Beat-Sync Rhythm Cuts",
  },
  {
    id: "affinity",
    name: "Affinity",
    short: "Af",
    category: "editing",
    color: "#38bdf8",
    target: "studio",
    desc: "Vector & Photo Design",
  },
  {
    id: "canva",
    name: "Canva",
    short: "Cv",
    category: "editing",
    color: "#00c4cc",
    target: "studio",
    desc: "Carousels & Ad Creatives",
  },
];

export function ToolBrandSymbol({ id, color = "#22d3ee", size = 28 }) {
  if (id === "premiere") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border font-mono-hud font-bold tracking-tight"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.42),
          color: "#c4b5fd",
          background: "rgba(139, 92, 246, 0.16)",
          borderColor: "rgba(167, 139, 250, 0.55)",
        }}
      >
        Pr
      </span>
    );
  }

  if (id === "aftereffects") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border font-mono-hud font-bold tracking-tight"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.42),
          color: "#a5b4fc",
          background: "rgba(99, 102, 241, 0.16)",
          borderColor: "rgba(129, 140, 248, 0.55)",
        }}
      >
        Ae
      </span>
    );
  }

  if (id === "davinci") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border"
        style={{
          width: size,
          height: size,
          background: "rgba(45, 212, 191, 0.14)",
          borderColor: "rgba(45, 212, 191, 0.5)",
        }}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
          <circle cx="12" cy="7.5" r="3" fill="#22d3ee" />
          <circle cx="8" cy="15.5" r="3" fill="#38bdf8" />
          <circle cx="16" cy="15.5" r="3" fill="#a78bfa" />
        </svg>
      </span>
    );
  }

  if (id === "vn") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border font-black tracking-tighter"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.42),
          color: "#090d12",
          background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
          borderColor: "rgba(251, 191, 36, 0.65)",
        }}
      >
        VN
      </span>
    );
  }

  if (id === "capcut") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border"
        style={{
          width: size,
          height: size,
          background: "rgba(255, 255, 255, 0.08)",
          borderColor: "rgba(34, 211, 238, 0.45)",
        }}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M5 8H13.5L19 11.5M5 16H13.5L19 12.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  if (id === "affinity") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border font-mono-hud font-bold"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.42),
          color: "#7dd3fc",
          background: "rgba(56, 189, 248, 0.16)",
          borderColor: "rgba(56, 189, 248, 0.55)",
        }}
      >
        Af
      </span>
    );
  }

  if (id === "canva") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border font-bold"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.4),
          color: "#67e8f9",
          background: "rgba(0, 196, 204, 0.18)",
          borderColor: "rgba(0, 196, 204, 0.6)",
        }}
      >
        Cv
      </span>
    );
  }

  if (id === "n8n") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border"
        style={{
          width: size,
          height: size,
          background: "rgba(34, 211, 238, 0.14)",
          borderColor: "rgba(34, 211, 238, 0.45)",
        }}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.2" stroke={color} strokeWidth="1.8" />
          <circle cx="12" cy="6.5" r="2.2" stroke={color} strokeWidth="1.8" />
          <circle cx="18.5" cy="12" r="2.2" stroke={color} strokeWidth="1.8" />
          <circle cx="12" cy="17.5" r="2.2" stroke={color} strokeWidth="1.8" />
          <path d="M7.5 11L10.2 8M13.8 8L16.5 11M7.5 13L10.2 16" stroke={color} strokeWidth="1.5" />
        </svg>
      </span>
    );
  }

  if (id === "python") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md border font-mono-hud font-bold"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.42),
          color: "#7dd3fc",
          background: "rgba(56, 189, 248, 0.14)",
          borderColor: "rgba(56, 189, 248, 0.5)",
        }}
      >
        Py
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center justify-center rounded-md border font-mono-hud font-bold"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.38),
        color,
        background: "rgba(34, 211, 238, 0.14)",
        borderColor: "rgba(34, 211, 238, 0.5)",
      }}
    >
      &lt;/&gt;
    </span>
  );
}

/** Animated Keyframe Diamond Symbol (universal After Effects / Premiere Pro animation marker) */
export function KeyframeDiamond({ color = "#22d3ee", size = 10, pulse = true }) {
  return (
    <motion.span
      animate={pulse ? { rotate: [45, 45, 225, 45], scale: [1, 1.18, 1, 1] } : {}}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      className="inline-block flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: color,
        transform: "rotate(45deg)",
        boxShadow: `0 0 10px ${color}99`,
      }}
      aria-hidden="true"
    />
  );
}
