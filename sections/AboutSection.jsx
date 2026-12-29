"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useInView,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import {
  FiArrowRight,
  FiCode,
  FiCpu,
  FiTrendingUp,
  FiMapPin,
  FiFilm,
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiCheckCircle,
  FiTerminal,
} from "react-icons/fi";
import TechSpotlightBackdrop from "@/components/TechSpotlightBackdrop";
import { RealBrandLogo } from "@/components/RealTechLogos";
import {
  IMPACT_STATS,
  SITE_CONFIG,
  EXPERIENCE_ITEMS,
  EDUCATION_ITEMS,
  ACHIEVEMENTS_LIST,
} from "@/data/portfolioData";

const PILLARS = [
  {
    icon: FiCpu,
    title: "AI & Workflow Automation",
    desc: "n8n agents, OpenAI/Claude pipelines & zero-manual CRM sync.",
    color: "#22d3ee",
  },
  {
    icon: FiTrendingUp,
    title: "Performance Growth",
    desc: "Meta & Google Ads scaled to 300K reach + 4-step GA4 A/B CRO.",
    color: "#38bdf8",
  },
  {
    icon: FiCode,
    title: "Full-Stack & Explainable ML",
    desc: "Next.js/TypeScript SaaS (RBAC) & Python SHAP fraud detection.",
    color: "#2dd4bf",
  },
  {
    icon: FiFilm,
    title: "Video Editing & Motion",
    desc: "Premiere Pro, After Effects, CapCut, VN, DaVinci, Affinity & Canva.",
    color: "#a78bfa",
  },
];

const CORE_LOGOS = [
  "Next.js",
  "Python",
  "OpenAI API",
  "n8n",
  "Premiere Pro",
  "After Effects",
  "CapCut",
  "VN",
  "DaVinci Resolve",
  "Canva",
];

const DOSSIER_TABS = [
  { id: "overview", label: "01 // Overview" },
  { id: "experience", label: "02 // Experience" },
  { id: "credentials", label: "03 // Education & Wins" },
];

/* Animated counter */
function Counter({ end, suffix, color, inView }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, end, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [inView, end]);
  return (
    <span style={{ color, fontFamily: "var(--font-display)" }}>
      {display}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("overview");

  const rawX = useSpring(0, { stiffness: 150, damping: 20 });
  const rawY = useSpring(0, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(rawY, [-1, 1], [8, -8]);
  const rotateY = useTransform(rawX, [-1, 1], [-8, 8]);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    rawX.set(((e.clientX - left) / width - 0.5) * 2);
    rawY.set(((e.clientY - top) / height - 0.5) * 2);
  };
  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.2)" }}
    >
      <TechSpotlightBackdrop className="section-padding">
        {/* Subtle cyber atmosphere */}
        <div className="absolute inset-0 pointer-events-none cyber-grid-bg opacity-35" />

        <div className="site-container relative z-10">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono-hud text-[11px] tracking-[0.2em] text-cyan-300 uppercase mb-4"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              DOSSIER // ABOUT ME
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Where Code, AI &amp; Motion{" "}
              <span className="gradient-text">Scale Real Growth</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* ══════════ LEFT — 3D PORTRAIT & TELEMETRY TILES ══════════ */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="relative max-w-[390px] mx-auto">
                {/* Floating badges */}
                <div className="absolute -top-3.5 right-3 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#051114]/90 px-3 py-1 font-mono-hud text-[10px] text-emerald-300 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open for Projects
                </div>

                <div className="absolute -bottom-3.5 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#050e14]/90 px-3 py-1 font-mono-hud text-[10px] text-cyan-300 backdrop-blur-md">
                  <FiMapPin size={10} />
                  {SITE_CONFIG.location}
                </div>

                {/* 3D tilt container */}
                <motion.div
                  ref={cardRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    perspective: 900,
                  }}
                  className="relative cursor-pointer"
                >
                  {/* Ambient cyan-violet halo */}
                  <div
                    className="pointer-events-none absolute -inset-4 rounded-3xl opacity-75 blur-xl"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 45%, rgba(34,211,238,0.18), rgba(139,92,246,0.12), transparent 72%)",
                    }}
                  />

                  {/* Corner reticle brackets */}
                  <div className="pointer-events-none absolute -top-2 -left-2 z-10 h-7 w-7 border-t-2 border-l-2 border-cyan-400" />
                  <div className="pointer-events-none absolute -bottom-2 -right-2 z-10 h-7 w-7 border-b-2 border-r-2 border-violet-400" />

                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#071116] shadow-[0_0_40px_rgba(34,211,238,0.12)]">
                    <img
                      src="/anandhu-portrait.jpg"
                      alt="Anandhu Anil"
                      className="h-full w-full object-cover object-center"
                      style={{ filter: "contrast(1.04) saturate(1.06)" }}
                    />

                    {/* Subtle HUD scanline */}
                    <motion.div
                      className="pointer-events-none absolute left-0 right-0 h-[1.5px]"
                      style={{
                        background:
                          "linear-gradient(to right, transparent, rgba(34,211,238,0.65), transparent)",
                      }}
                      animate={{ top: ["0%", "100%"] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                    />

                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(3,8,10,0.94) 0%, rgba(3,8,10,0.22) 30%, transparent 58%)",
                      }}
                    />

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-base font-bold text-white leading-tight">
                          Anandhu Anil
                        </p>
                        <p className="font-mono-hud text-[10px] tracking-[0.16em] text-cyan-300 uppercase mt-0.5">
                          AI Growth Engineer · Video Editor
                        </p>
                      </div>
                      <span className="rounded-md border border-white/15 bg-black/60 px-2 py-0.5 font-mono-hud text-[10px] text-violet-300">
                        MCA 7.79
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Glassmorphic Telemetry Stat Tiles */}
              <div className="grid grid-cols-2 gap-3.5 max-w-[390px] mx-auto">
                {IMPACT_STATS.map(({ end, suffix, label, color }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.25 + i * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="rounded-xl border border-cyan-400/20 bg-[#071116]/90 p-4 text-center transition-colors hover:border-cyan-400/50 hover:shadow-[0_8px_28px_rgba(34,211,238,0.12)]"
                  >
                    <p className="text-2xl sm:text-3xl font-bold mb-0.5">
                      <Counter end={end} suffix={suffix} color={color} inView={inView} />
                    </p>
                    <p className="font-mono-hud text-[10px] tracking-wider text-slate-400 uppercase">
                      {label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ══════════ RIGHT — INTERACTIVE HUD DOSSIER CONSOLE ══════════ */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-7 rounded-2xl border border-cyan-400/25 bg-[#071116]/95 p-5 sm:p-7 shadow-[0_0_45px_rgba(34,211,238,0.09)] flex flex-col justify-between"
            >
              {/* Console Top Bar + Tab Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 font-mono-hud text-[11px] tracking-[0.16em] text-cyan-300 uppercase">
                  <FiTerminal className="h-4 w-4 text-cyan-400" />
                  <span>PROFILE_CONSOLE.SYS</span>
                </div>

                <div
                  role="tablist"
                  aria-label="About dossier tabs"
                  className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#040a0e] p-1"
                >
                  {DOSSIER_TABS.map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-lg px-3 py-1.5 font-mono-hud text-[11px] transition-all ${
                          selected
                            ? "bg-cyan-400 text-[#031015] font-semibold"
                            : "text-slate-300 hover:text-cyan-300"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Body */}
              <div className="py-5 min-h-[340px]">
                <AnimatePresence mode="wait">
                  {activeTab === "overview" && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5"
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                        I bridge <span className="text-white font-semibold">engineering precision</span>{" "}
                        with <span className="text-cyan-300 font-semibold">growth &amp; creative motion</span>.{" "}
                        Currently pursuing my MCA at GLS University (CGPA 7.79), I build full-stack web apps,
                        autonomous AI workflows, explainable ML risk tools, and high-retention reels that move real business metrics.
                      </p>

                      {/* 4 Interactive Discipline Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PILLARS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={item.title}
                              className="group rounded-xl border border-white/10 bg-[#040a0e] p-4 transition-all hover:border-cyan-400/45"
                            >
                              <div className="flex items-center gap-2.5 mb-1.5">
                                <span
                                  className="flex h-7 w-7 items-center justify-center rounded-lg"
                                  style={{ background: `${item.color}1a`, color: item.color }}
                                >
                                  <Icon size={14} />
                                </span>
                                <h3 className="text-sm font-semibold text-white">
                                  {item.title}
                                </h3>
                              </div>
                              <p className="text-xs leading-relaxed text-slate-400">
                                {item.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Real Brand Logos Strip */}
                      <div className="rounded-xl border border-white/10 bg-[#040a0e] p-4">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="font-mono-hud text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                            Core Stack · Tech &amp; Editing
                          </span>
                          <Link
                            href="/about#tools"
                            className="font-mono-hud text-[10px] text-cyan-300 hover:underline"
                          >
                            All 24+ Tools →
                          </Link>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {CORE_LOGOS.map((tool) => (
                            <span
                              key={tool}
                              title={tool}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#071116] px-2.5 py-1.5 text-[11px] text-slate-200"
                            >
                              <RealBrandLogo name={tool} size={14} />
                              <span>{tool}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "experience" && (
                    <motion.div
                      key="experience"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      {EXPERIENCE_ITEMS.map((exp) => (
                        <div
                          key={exp.company + exp.role}
                          className="rounded-xl border border-white/10 bg-[#040a0e] p-4 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <FiBriefcase className="text-cyan-400 h-4 w-4 flex-shrink-0" />
                              <span className="text-sm font-bold text-white">
                                {exp.role}
                              </span>
                            </div>
                            <span className="font-mono-hud text-[10px] text-cyan-300 rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5">
                              {exp.period}
                            </span>
                          </div>
                          <p className="font-mono-hud text-xs text-slate-400">
                            {exp.company}
                          </p>
                          <ul className="space-y-1.5 pt-1">
                            {(exp.highlights || []).slice(0, 2).map((hl, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs text-slate-300"
                              >
                                <FiCheckCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "credentials" && (
                    <motion.div
                      key="credentials"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {EDUCATION_ITEMS.map((edu) => (
                          <div
                            key={edu.degree}
                            className="rounded-xl border border-cyan-400/20 bg-[#040a0e] p-4"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <FiBookOpen className="h-4 w-4 text-cyan-400" />
                              <span className="font-mono-hud text-[10px] text-cyan-300">
                                {edu.score}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-white">
                              {edu.degree}
                            </h4>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {edu.institution} · {edu.period}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2.5">
                        {ACHIEVEMENTS_LIST.slice(0, 3).map((ach) => (
                          <div
                            key={ach.title}
                            className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#040a0e] p-3.5"
                          >
                            <FiAward className="mt-0.5 h-4 w-4 flex-shrink-0 text-violet-400" />
                            <div>
                              <div className="text-xs sm:text-sm font-semibold text-white">
                                {ach.title}{" "}
                                <span className="font-mono-hud text-[10px] text-cyan-300 ml-1">
                                  ({ach.subtitle})
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5">
                                {ach.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 pt-1">
                        <span className="font-mono-hud text-[10px] uppercase text-cyan-300">
                          Languages:
                        </span>
                        {(SITE_CONFIG.languages || []).map((lang) => (
                          <span
                            key={lang}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-slate-200"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Console Footer CTAs */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-xs sm:text-sm font-semibold text-[#031015] shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-transform hover:scale-[1.03]"
                  >
                    Open Full /about Dossier
                    <FiArrowRight
                      size={15}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs sm:text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                  >
                    Explore Projects
                  </button>
                </div>

                <Link
                  href="/reels"
                  className="inline-flex items-center gap-1.5 font-mono-hud text-xs text-violet-300 hover:text-violet-200"
                >
                  <FiFilm size={13} /> Watch Edited Reels →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </TechSpotlightBackdrop>
    </section>
  );
}
