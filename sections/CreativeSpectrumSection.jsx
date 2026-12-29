"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { FiCode, FiCpu, FiTrendingUp, FiShield, FiGlobe } from "react-icons/fi";
import { DISCIPLINE_TO_PROJECT_CATEGORY } from "@/data/portfolioData";

/* Aurora center positions for each category */
const AURORA_POS = [
  { x: 63, y: 38 },
  { x: 71, y: 58 },
  { x: 56, y: 44 },
  { x: 68, y: 64 },
  { x: 75, y: 34 },
];

/* Pre-generated floating particles */
const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.3 + 3) % 88 + 4}%`,
  size: 2 + (i % 3) * 1.5,
  duration: 11 + (i % 5) * 2.5,
  delay: i * 0.85,
  opacity: 0.08 + (i % 4) * 0.05,
}));

/* Vertical data stream lines */
const STREAMS = [
  { left: "12%", delay: 0,   dur: 5.2 },
  { left: "29%", delay: 1.8, dur: 4.5 },
  { left: "47%", delay: 0.6, dur: 6.1 },
  { left: "71%", delay: 2.4, dur: 4.8 },
  { left: "86%", delay: 1.1, dur: 5.6 },
];

const categories = [
  {
    id: "ai",
    num: "01",
    icon: FiCpu,
    title: "AI & Automation",
    subtitle: "Agents & Zero-Touch Ops",
    color: "#22d3ee",
    description:
      "Replacing manual CRM and content workflows with n8n AI agents, Zapier webhooks, and OpenAI / Claude / Gemini API pipelines built for human-in-the-loop reliability.",
    tags: ["OpenAI API", "Claude API", "Gemini API", "n8n", "Zapier", "LangChain"],
    stat: "0",
    statLabel: "Manual CRM Data Entry",
  },
  {
    id: "growth",
    num: "02",
    icon: FiTrendingUp,
    title: "Growth & MarTech",
    subtitle: "Code That Brings In Leads",
    color: "#38bdf8",
    description:
      "A/B-tested Meta & Google Ads funnels, 4-step GA4 event attribution, UTM tracking, statistical lift calculators (LeadLift), and automated Zoho CRM lead routing.",
    tags: ["Meta Ads", "Google Ads", "GA4 Funnels", "A/B Testing", "Zoho CRM"],
    stat: "300K",
    statLabel: "Monthly Ad Reach",
  },
  {
    id: "saas",
    num: "03",
    icon: FiCode,
    title: "Full-Stack SaaS",
    subtitle: "Multi-Tenant Systems",
    color: "#22d3ee",
    description:
      "Production-grade TypeScript monorepos and MERN platforms featuring tenantId database isolation, JWT auth, permission-based RBAC, and operational KPI dashboards.",
    tags: ["React.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL"],
    stat: "CoreSphere",
    statLabel: "& TransitOps Platforms",
  },
  {
    id: "ml",
    num: "04",
    icon: FiShield,
    title: "Explainable ML",
    subtitle: "Risk & Graph Analytics",
    color: "#38bdf8",
    description:
      "Applied machine learning and NetworkX graph analytics with SHAP explainability — built DebtGraph to flag suspicious invoices and automate financial reconciliation.",
    tags: ["Python", "Scikit-learn", "SHAP", "NetworkX", "Pandas"],
    stat: "3,000+",
    statLabel: "Real Txns Audited",
  },
  {
    id: "web",
    num: "05",
    icon: FiGlobe,
    title: "Client Web & Content",
    subtitle: "End-to-End Delivery",
    color: "#22d3ee",
    description:
      "Responsive commercial websites (Triton Hub, Shubham Enterprise) paired with AI-scaled social posts, carousels, and video scripts backed by campus leadership.",
    tags: ["Tailwind CSS", "Figma", "Vercel", "Carousels", "Video Scripts"],
    stat: "~50K",
    statLabel: "Monthly Visitors Converted",
  },
];

export default function CreativeSpectrumSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      Math.floor(v * categories.length),
      categories.length - 1
    );
    setActiveIndex(idx);
  });

  const active = categories[activeIndex];

  const jumpToStep = (index) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    const targetProgress = (index + 0.15) / categories.length;
    window.scrollTo({
      top: containerTop + scrollableDistance * Math.min(targetProgress, 0.98),
      behavior: "smooth",
    });
  };

  return (
    /* Scroll container — each category gets 100vh of scroll room */
    <div ref={containerRef} id="spectrum" className="relative z-10" style={{ height: `${categories.length * 100}vh`, borderTop: "1px solid rgba(34,211,238,0.2)" }}>

      {/* Sticky viewport-height panel */}
      <div
        className="sticky top-0 h-screen overflow-hidden flex flex-col"
        style={{ background: "#03080a" }}
      >
        {/* ── Top progress bar ── */}
        <motion.div
          className="absolute top-0 left-0 h-[2px] w-full z-20 origin-left"
          style={{ scaleX: scrollYProgress, background: active.color }}
        />

        {/* ══ CREATIVE BACKGROUND SYSTEM ══ */}

        {/* 1 — Static dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        {/* 2 — Primary aurora blob: position + color morphs per category */}
        <motion.div
          className="absolute pointer-events-none"
          animate={{
            left: `${AURORA_POS[activeIndex].x}%`,
            top:  `${AURORA_POS[activeIndex].y}%`,
          }}
          transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <motion.div
            animate={{ backgroundColor: active.color }}
            transition={{ duration: 1.3 }}
            style={{
              width:  "clamp(340px, 48vw, 620px)",
              height: "clamp(260px, 38vw, 480px)",
              borderRadius: "50%",
              filter: "blur(115px)",
              opacity: 0.11,
            }}
          />
        </motion.div>

        {/* 3 — Counter aurora (bottom-left, opposite colour, breathing) */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: "-12%", left: "8%", width: 420, height: 360, filter: "blur(100px)" }}
        >
          <motion.div
            className="w-full h-full rounded-full"
            animate={{ backgroundColor: activeIndex % 2 === 0 ? "#38bdf8" : "#22d3ee" }}
            transition={{ duration: 1.5 }}
            style={{ opacity: 0.06 }}
          />
        </motion.div>

        {/* 4 — Radar pulse rings (right side, behind card) */}
        <div
          className="absolute pointer-events-none"
          style={{ right: "22%", top: "50%", transform: "translateY(-50%)" }}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              animate={{ scale: [0.08, 3.6], opacity: [0.55, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: i * 1.25, ease: "easeOut" }}
              style={{
                width: 150, height: 150,
                top: -75, left: -75,
                border: `1px solid ${active.color}`,
              }}
            />
          ))}
        </div>

        {/* 5 — Floating particles drifting upward */}
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            animate={{ y: ["0vh", "-108vh"], opacity: [0, p.opacity, p.opacity, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
            style={{
              left: p.left, bottom: 0,
              width: p.size, height: p.size,
              backgroundColor: active.color,
            }}
          />
        ))}

        {/* 6 — Vertical data streams */}
        {STREAMS.map((s, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 pointer-events-none"
            style={{ left: s.left, width: 1, backgroundColor: active.color, opacity: 0.06 }}
          >
            <motion.div
              className="absolute w-full"
              animate={{ top: ["-130px", "110vh"] }}
              transition={{ duration: s.dur, repeat: Infinity, delay: s.delay, ease: "linear" }}
              style={{
                height: 130,
                background: `linear-gradient(to bottom, transparent, ${active.color}40, transparent)`,
              }}
            />
          </div>
        ))}

        {/* 7 — Slow horizontal sweep line */}
        <motion.div
          className="absolute left-0 right-0 pointer-events-none"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{
            height: 1,
            background: `linear-gradient(to right, transparent, ${active.color}18, transparent)`,
          }}
        />

        {/* ── Main layout ── */}
        <div className="site-container w-full flex flex-col h-full pt-5 pb-4 md:pt-7 md:pb-5 lg:pt-9 lg:pb-6 gap-3 md:gap-4 relative z-10">

          {/* Section label */}
          <div className="text-center flex-shrink-0">
            <p
              className="text-[#22d3ee] text-[13px] tracking-[0.22em] uppercase font-mono-hud"
            >
              [engineering_&_growth_spectrum]
            </p>
          </div>

          {/* ── Mobile-only horizontal tab strip (hidden on lg) ── */}
          <div
            className="flex lg:hidden items-center gap-2 overflow-x-auto flex-shrink-0"
            style={{ scrollbarWidth: "none" }}
          >
            {categories.map((cat, i) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => jumpToStep(i)}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-all duration-300"
                style={{
                  borderColor: i === activeIndex ? cat.color : "rgba(34,211,238,0.2)",
                  color: i === activeIndex ? cat.color : "#666666",
                  background: i === activeIndex ? cat.color + "12" : "transparent",
                }}
              >
                <cat.icon size={10} />
                {cat.title}
              </button>
            ))}
          </div>

          {/* Two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-12 items-center flex-1 min-h-0">

            {/* ── Left: vertical stepper (desktop only) ── */}
            <div className="hidden lg:block lg:col-span-2 relative">
              {/* Static connecting line */}
              <div
                className="absolute left-5 top-5 bottom-5 w-px"
                style={{ background: "#1c1c1c" }}
              />

              {/* Animated progress line */}
              <motion.div
                className="absolute left-5 top-5 w-px"
                animate={{
                  height:
                    activeIndex === 0
                      ? "0%"
                      : `calc(${(activeIndex / (categories.length - 1)) * 100}% - 10px)`,
                }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ background: active.color }}
              />

              <div className="space-y-4 relative z-10">
                {categories.map((cat, i) => {
                  const isActive = i === activeIndex;
                  const isPast = i < activeIndex;
                  const Icon = cat.icon;

                  return (
                    <motion.button
                      type="button"
                      key={cat.id}
                      onClick={() => jumpToStep(i)}
                      className="flex items-center gap-5 w-full text-left cursor-pointer"
                      animate={{ opacity: isActive ? 1 : isPast ? 0.55 : 0.25 }}
                      whileHover={{ opacity: 1, x: 4 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Node */}
                      <div className="relative flex-shrink-0">
                        <motion.div
                          className="w-10 h-10 rounded-full flex items-center justify-center relative z-10"
                          animate={{
                            borderColor: isActive
                              ? cat.color
                              : isPast
                              ? cat.color + "50"
                              : "rgba(34,211,238,0.2)",
                            background: isActive
                              ? cat.color + "18"
                              : "rgba(0,0,0,0)",
                          }}
                          style={{ border: "1px solid" }}
                          transition={{ duration: 0.35 }}
                        >
                          <Icon
                            size={15}
                            style={{
                              color: isActive
                                ? cat.color
                                : isPast
                                ? cat.color + "70"
                                : "#3a3a3a",
                            }}
                          />
                        </motion.div>

                        {/* Pulse ring on active */}
                        {isActive && (
                          <motion.div
                            className="absolute inset-0 rounded-full pointer-events-none"
                            animate={{ scale: [1, 1.9, 1], opacity: [0.45, 0, 0.45] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                            style={{ background: cat.color + "28" }}
                          />
                        )}
                      </div>

                      {/* Label */}
                      <div className="flex-1 min-w-0">
                        <motion.p
                          className="font-semibold truncate transition-all duration-300"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: isActive ? "1.05rem" : "0.8rem",
                            color: isActive ? "#ffffff" : "#3a3a3a",
                          }}
                        >
                          {cat.title}
                        </motion.p>
                        <AnimatePresence>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.25 }}
                              className="text-xs mt-0.5"
                              style={{ color: cat.color }}
                            >
                              {cat.subtitle}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Number badge */}
                      <motion.span
                        className="text-xs font-mono flex-shrink-0"
                        animate={{ color: isActive ? cat.color : "rgba(34,211,238,0.2)" }}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {cat.num}
                      </motion.span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* ── Right: content card ── */}
            <div className="col-span-1 lg:col-span-3 relative">
              {/* Watermark number */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`wm-${activeIndex}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 0.035, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute -top-6 right-0 select-none pointer-events-none leading-none font-bold"
                  style={{
                    fontSize: "clamp(5rem, 14vw, 10rem)",
                    fontFamily: "var(--font-display)",
                    color: active.color,
                  }}
                >
                  {active.num}
                </motion.span>
              </AnimatePresence>

              {/* Animated content card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 50, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="relative z-10 rounded-3xl border"
                  style={{
                    background: "linear-gradient(145deg, #071116 0%, #0c0c0c 100%)",
                    borderColor: active.color + "28",
                    boxShadow: `0 24px 80px ${active.color}08, inset 0 1px 0 ${active.color}10`,
                    padding: "clamp(1.2rem, 3.5vw, 2rem)",
                  }}
                >
                  {/* Icon + heading */}
                  <div className="flex items-start gap-4 mb-5">
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: active.color + "12",
                        color: active.color,
                        boxShadow: `0 0 40px ${active.color}22`,
                      }}
                    >
                      <active.icon size={22} />
                    </motion.div>
                    <div>
                      <h3
                        className="text-2xl md:text-3xl font-bold text-white leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {active.title}
                      </h3>
                      <p className="text-sm mt-1.5" style={{ color: active.color }}>
                        — {active.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[#777] leading-relaxed mb-5 text-sm">
                    {active.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {active.tags.map((tag, i) => (
                      <motion.span
                        key={`${activeIndex}-${tag}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.07, duration: 0.3 }}
                        className="px-3 py-1.5 rounded-full text-xs border"
                        style={{
                          borderColor: active.color + "30",
                          color: active.color,
                          background: active.color + "08",
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Bottom row */}
                  <div
                    className="flex items-center justify-between pt-4 border-t"
                    style={{ borderColor: "#1c1c1c" }}
                  >
                    <div>
                      <p
                        className="text-2xl font-bold"
                        style={{
                          color: active.color,
                          fontFamily: "var(--font-display)",
                        }}
                      >
                        {active.stat}
                      </p>
                      <p className="text-[#444] text-xs mt-0.5">{active.statLabel}</p>
                    </div>
                    <Link
                      href={`/projects?category=${encodeURIComponent(
                        DISCIPLINE_TO_PROJECT_CATEGORY[active.id] || "All"
                      )}`}
                      className="group flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
                      style={{ background: active.color, color: "#03080a" }}
                    >
                      View {active.title} Work
                      <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                        →
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ── Bottom: counter + dot nav ── */}
          <div className="flex items-center justify-center gap-6 flex-shrink-0">
            <span
              className="text-[rgba(34,211,238,0.2)] text-xs font-mono"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              {categories.map((_, i) => (
                <motion.div
                  key={i}
                  className="h-[2px] rounded-full"
                  animate={{
                    width: i === activeIndex ? 28 : 6,
                    background: i === activeIndex ? active.color : "#242424",
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              ))}
            </div>

            <span
              className="text-[rgba(34,211,238,0.2)] text-xs font-mono"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {String(categories.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
