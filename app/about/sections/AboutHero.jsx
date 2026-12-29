"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiArrowUpRight,
  FiPlay,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiActivity,
  FiTerminal,
  FiZap,
} from "react-icons/fi";
import { SITE_CONFIG } from "@/data/portfolioData";
import TechSpotlightBackdrop from "@/components/TechSpotlightBackdrop";
import {
  RealBrandLogo,
  ABOUT_LOGO_SHOWCASE,
  getToolMeta,
} from "@/components/RealTechLogos";

const VIEWPORT_STREAMS = [
  {
    id: "leadlift",
    code: "01 // LEADLIFT CRO",
    title: "LeadLift — Growth Experiment Engine",
    metric: "4-Step GA4 Funnel · Z-Test Winner Engine",
    video: "/videos/leadlift-brag.mp4",
    accent: "#22d3ee",
  },
  {
    id: "vanshi",
    code: "02 // VANSHI PIPELINE",
    title: "Vanshi Wealth — AI Growth & CRM",
    metric: "300K Reach · Zapier -> Zoho + n8n",
    video: "/videos/vanshi-wealth-pipeline-brag.mp4",
    accent: "#38bdf8",
  },
  {
    id: "debtgraph",
    code: "03 // DEBTGRAPH ML",
    title: "DebtGraph — Explainable Fraud Detection",
    metric: "3,000+ Txns Audited · SHAP + NetworkX",
    video: "/videos/debtgraph-brag.mp4",
    accent: "#38bdf8",
  },
  {
    id: "funddesk",
    code: "04 // FUNDDESK AI",
    title: "FundDesk_ai — Mutual Fund RAG Agent",
    metric: "Python · Guardrailed Citations",
    video: "/videos/funddesk-ai-brag.mp4",
    accent: "#22d3ee",
  },
  {
    id: "coresphere",
    code: "05 // CORESPHERE ERP",
    title: "CoreSphere — Multi-Tenant SaaS Monorepo",
    metric: "tenantId Isolation · RBAC Auth + HR",
    video: "/videos/coresphere-brag.mp4",
    accent: "#a78bfa",
  },
  {
    id: "transitops",
    code: "06 // TRANSITOPS",
    title: "TransitOps — MERN Fleet Operations",
    metric: "JWT Auth · Live KPI Dashboards",
    video: "/videos/transitops-brag.mp4",
    accent: "#2dd4bf",
  },
];

const EQ_PATTERN = [34, 62, 48, 86, 52, 92, 41, 75, 58, 88, 39, 70, 82, 46, 65, 36];

export default function AboutHero() {
  const videoRef = useRef(null);
  const [activeStreamIdx, setActiveStreamIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(28);
  const [timecode, setTimecode] = useState("00:01:15:18");
  const [tick, setTick] = useState(0);

  const activeStream = VIEWPORT_STREAMS[activeStreamIdx];

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const ist = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      );
      const h = String(ist.getHours()).padStart(2, "0");
      const m = String(ist.getMinutes()).padStart(2, "0");
      const s = String(ist.getSeconds()).padStart(2, "0");
      const f = String(Math.floor((now.getMilliseconds() / 1000) * 24)).padStart(
        2,
        "0"
      );
      setTimecode(`${h}:${m}:${s}:${f}`);
      setTick((prev) => (prev + 1) % 100);
    }, 250);
    return () => clearInterval(interval);
  }, []);

  const handleTogglePlay = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    const vid = videoRef.current;
    if (vid) {
      if (nextPlaying) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    }
  };

  const handleStreamSelect = (idx) => {
    setActiveStreamIdx(idx);
    setProgress(12);
    setIsPlaying(true);
  };

  const handleScrub = (e) => {
    const val = Number(e.target.value);
    setProgress(val);
    const vid = videoRef.current;
    if (vid && Number.isFinite(vid.duration) && vid.duration > 0) {
      vid.currentTime = (val / 100) * vid.duration;
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (vid && Number.isFinite(vid.duration) && vid.duration > 0) {
      setProgress(Math.round((vid.currentTime / vid.duration) * 100));
    }
  };

  const linkedinUrl =
    SITE_CONFIG?.socials?.linkedin ||
    "https://www.linkedin.com/in/anandhu-anil024";
  const githubUrl =
    SITE_CONFIG?.socials?.github || "https://github.com/AnandhuAnil14377";

  return (
    <TechSpotlightBackdrop
      id="about-hero"
      className="relative overflow-hidden border-b border-cyan-500/15 bg-[#03080a] cyber-grid-bg"
      style={{ paddingTop: "5.75rem", paddingBottom: "3.25rem" }}
    >
      <div className="site-container relative z-10">
        {/* Top HUD Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-400/20 bg-[#071116]/90 px-4 py-2.5 backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono-hud text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
              ABOUT — AI GROWTH &amp; TECH BUILDER
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <nav
              aria-label="About sections"
              className="hidden md:flex items-center gap-1.5"
            >
              {[
                { label: "Capabilities", href: "#capabilities" },
                { label: "Editing", href: "#editing-studio" },
                { label: "Ledger", href: "#timeline" },
                { label: "Showcase", href: "#tools" },
                { label: "Connect", href: "#contact" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-hud text-[10px] tracking-[0.12em] text-slate-400 uppercase transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 rounded-md border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 font-mono-hud text-[11px] text-cyan-200">
              <FiActivity className="h-3.5 w-3.5 text-cyan-400" />
              <span>IST {timecode}</span>
            </div>
          </div>
        </motion.div>

        {/* Main Hero Split: Profile Identity (Left) + Interactive Viewport (Right) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Avatar HUD + Bio + Telemetry */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-5">
              {/* Glowing Reticle Portrait */}
              <div className="relative flex-shrink-0">
                <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-500/40 via-sky-400/20 to-transparent blur-md" />
                <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-full border-2 border-cyan-400/60 p-1.5 bg-[#050d12]">
                  <img
                    src="/anandhu-portrait.jpg"
                    alt="Anandhu Anil — AI Growth Engineer"
                    className="h-full w-full rounded-full object-cover object-center"
                  />
                  <span
                    className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full border-2 border-[#03080a] bg-emerald-400"
                    title="Open for Projects (IST)"
                  />
                </div>
              </div>

              {/* Side Telemetry Counters */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono-hud text-[11px] tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    Availability: {SITE_CONFIG?.availability || "Open for Projects (IST)"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono-hud text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-cyan-300">
                    <FiMapPin className="h-3.5 w-3.5" />
                    {SITE_CONFIG?.location || "Ahmedabad, Gujarat"}
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="text-slate-300">03+ YRS EXECUTION</span>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono-hud text-xs tracking-[0.22em] text-cyan-400 uppercase">
                DOSSIER // {SITE_CONFIG?.role || "AI Growth Engineer"}
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                {SITE_CONFIG?.name || "Anandhu Anil"}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                {SITE_CONFIG?.summary ||
                  "AI Growth Engineer blending autonomous LLM/n8n workflows, FastAPI & SHAP machine learning, and conversion-focused web engineering across Vanshi Wealth, Krishna Constructions, and freelance SaaS builds."}
              </p>
            </div>

            {/* Dual Pill CTAs + Quick Stats */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-[#031015] shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-transform hover:scale-[1.02]"
              >
                <FiZap className="h-4 w-4" />
                Explore Work
                <FiArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-500/20"
              >
                Send Inquiry
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 font-mono-hud text-xs text-slate-300 transition-colors hover:border-[#0A66C2]/70 hover:text-white"
              >
                <RealBrandLogo name="LinkedIn" size={14} />
                LinkedIn <FiArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-2.5 font-mono-hud text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <RealBrandLogo name="GitHub" size={14} />
                GitHub <FiArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Compact Telemetry Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { label: "Landing CRO", value: "+38%", sub: "Vanshi Wealth" },
                { label: "Lead Speed", value: "-25%", sub: "LeadLift AI" },
                { label: "MCA CGPA", value: "7.79", sub: "GLS University" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-cyan-400/15 bg-[#071116]/85 px-3.5 py-3"
                >
                  <div className="font-mono-hud text-[10px] tracking-wider text-slate-400 uppercase">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-mono-hud text-xl font-bold text-cyan-300">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-slate-500">{stat.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Telemetry Media Viewport */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#061015] shadow-[0_0_45px_rgba(34,211,238,0.14)]">
              {/* Viewport Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-400/15 bg-[#040a0d]/95 px-4 py-3">
                <div className="flex items-center gap-2">
                  <FiTerminal className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono-hud text-[11px] tracking-[0.15em] text-cyan-200 uppercase">
                    SYS_VIEWPORT // {activeStream.code}
                  </span>
                </div>

                {/* Stream Selector Pills */}
                <div className="flex items-center gap-1.5">
                  {VIEWPORT_STREAMS.map((stream, idx) => (
                    <button
                      key={stream.id}
                      type="button"
                      onClick={() => handleStreamSelect(idx)}
                      className={`rounded-md px-2.5 py-1 font-mono-hud text-[10px] tracking-wider transition-all ${
                        idx === activeStreamIdx
                          ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/50"
                          : "border border-white/10 text-slate-400 hover:text-white"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Canvas */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  key={activeStream.video}
                  src={activeStream.video}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onTimeUpdate={handleTimeUpdate}
                  className="h-full w-full object-contain bg-black"
                />

                {/* HUD Scanline & Crosshair Overlay */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(3,8,10,0.25) 0%, rgba(3,8,10,0.08) 45%, rgba(3,8,10,0.88) 100%)",
                  }}
                />
                <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-cyan-400/70" />
                <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-cyan-400/70" />

                {/* Floating Caption Inside Viewport */}
                <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="font-mono-hud text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
                      {activeStream.metric}
                    </div>
                    <div className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                      {activeStream.title}
                    </div>
                  </div>

                  {/* Animated EQ Visualizer Bars */}
                  <div
                    aria-hidden="true"
                    className="flex h-7 items-end gap-[3px] rounded-md border border-cyan-400/20 bg-black/55 px-2 py-1"
                  >
                    {EQ_PATTERN.map((baseHeight, i) => {
                      const heightPct = isPlaying
                        ? Math.max(
                            18,
                            ((baseHeight + tick * ((i % 3) + 2)) % 85) + 15
                          )
                        : Math.max(18, Math.round(baseHeight * 0.4));
                      return (
                        <span
                          key={i}
                          className="w-[3px] rounded-full bg-cyan-400 transition-all duration-150"
                          style={{ height: `${heightPct}%` }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Interactive Timeline Scrubber & Transport Controls */}
              <div className="flex items-center gap-3 border-t border-cyan-400/15 bg-[#050c10] px-4 py-3">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause viewport stream" : "Play viewport stream"}
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-500/10 text-cyan-300 transition-colors hover:bg-cyan-500/25"
                >
                  {isPlaying ? (
                    <FiPause className="h-3.5 w-3.5" />
                  ) : (
                    <FiPlay className="h-3.5 w-3.5 ml-0.5" />
                  )}
                </button>

                <div className="flex-1 flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={handleScrub}
                    aria-label="Viewport stream timeline"
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-cyan-400"
                  />
                  <span className="font-mono-hud text-[11px] text-cyan-300 tabular-nums w-10 text-right">
                    {String(progress).padStart(2, "0")}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  aria-label={isMuted ? "Unmute stream" : "Mute stream"}
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {isMuted ? (
                    <FiVolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <FiVolume2 className="h-3.5 w-3.5 text-cyan-300" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Real-Logo Stack Dock */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-8 rounded-2xl border border-cyan-400/20 bg-[#071116]/80 p-4 backdrop-blur-md"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-hud text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
              ACTIVE STACK // TECH, AI, GROWTH &amp; EDITING LOGOS
            </span>
            <a
              href="#tools"
              className="font-mono-hud text-[10px] text-slate-400 hover:text-cyan-300 transition-colors"
            >
              Inspect Interactive Arsenal ↓
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {ABOUT_LOGO_SHOWCASE.filter((item) =>
              [
                "OpenAI API",
                "Claude API",
                "n8n",
                "Zapier",
                "Meta Ads Manager",
                "GA4",
                "React.js",
                "Next.js",
                "TypeScript",
                "Python",
                "FastAPI",
                "MongoDB",
                "Premiere Pro",
                "After Effects",
                "CapCut",
                "VN",
                "DaVinci Resolve",
                "Affinity",
                "Canva",
                "GitHub",
              ].includes(item.name)
            ).map((item) => {
              const meta = getToolMeta(item.name);
              return (
                <Link
                  key={item.name}
                  href={`/projects?skill=${encodeURIComponent(item.skill)}`}
                  title={`${item.name} — ${meta.role}`}
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#040a0e] px-3 py-1.5 text-xs text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_0_18px_rgba(34,211,238,0.18)]"
                >
                  <RealBrandLogo name={item.name} size={16} />
                  <span className="font-medium group-hover:text-white">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </TechSpotlightBackdrop>
  );
}
