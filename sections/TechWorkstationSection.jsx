"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiTerminal, FiSliders, FiPlay, FiPause, FiScissors } from "react-icons/fi";
import { ToolBrandSymbol, KeyframeDiamond } from "@/components/TechEditingSymbols";

const CODE_TABS = [
  {
    id: "n8n",
    file: "zapier_zoho_sync.ts",
    pct: 96,
    label: "CRM AUTOMATION",
    code: `export async function syncLeadToZoho(payload: LeadEvent) {
  const enriched = {
    source: payload.utm_source ?? "meta_ads",
    variant: payload.ab_variant,
    funnel_stage: "qualified_lead",
  };
  await fetch(process.env.ZAPIER_WEBHOOK_URL!, {
    method: "POST",
    body: JSON.stringify(enriched),
  });
  return { synced: true, manualEntry: 0 };
}`,
  },
  {
    id: "shap",
    file: "debtgraph_shap.py",
    pct: 91,
    label: "EXPLAINABLE ML",
    code: `import shap, networkx as nx
from sklearn.ensemble import IsolationForest

def audit_transactions(df):
    G = nx.from_pandas_edgelist(df, "company", "vendor")
    model = IsolationForest(contamination=0.04).fit(X)
    explainer = shap.TreeExplainer(model)
    return explainer.shap_values(X)  # 3,000+ txns audited`,
  },
  {
    id: "rbac",
    file: "coresphere_tenant.ts",
    pct: 94,
    label: "MULTI-TENANT SAAS",
    code: `export function withTenantGuard(req: TenantReq) {
  if (!req.user?.tenantId) throw new ForbiddenError();
  return db.collection("hr_records").find({
    tenantId: req.user.tenantId,
    role: { $in: req.permissions },
  });
}`,
  },
];

const GRADE_PRESETS = [
  { id: "cyan", name: "Cyber Cyan", filter: "saturate(1.15) hue-rotate(0deg)", accent: "#22d3ee" },
  { id: "deep", name: "Deep Teal", filter: "contrast(1.1) brightness(0.95) hue-rotate(-18deg)", accent: "#38bdf8" },
  { id: "mono", name: "Noir Mono", filter: "grayscale(0.75) contrast(1.2)", accent: "#cbd5e1" },
];

const STUDIO_BRAG_REELS = [
  { id: "leadlift", label: "LeadLift", video: "/videos/leadlift-brag.mp4" },
  { id: "vanshi", label: "Vanshi Wealth", video: "/videos/vanshi-wealth-pipeline-brag.mp4" },
  { id: "debtgraph", label: "DebtGraph", video: "/videos/debtgraph-brag.mp4" },
  { id: "funddesk", label: "FundDesk_ai", video: "/videos/funddesk-ai-brag.mp4" },
  { id: "coresphere", label: "CoreSphere", video: "/videos/coresphere-brag.mp4" },
  { id: "transitops", label: "TransitOps", video: "/videos/transitops-brag.mp4" },
  { id: "twiggygenie", label: "TwiggyGenie", video: "/videos/twiggy-genie-brag.mp4" },
];

const WAVE_BARS = [24, 52, 78, 42, 88, 64, 92, 38, 70, 54, 84, 46, 76, 62, 90, 48, 68, 34, 74, 58];

export default function TechWorkstationSection() {
  const [codeIdx, setCodeIdx] = useState(0);
  const [gradeIdx, setGradeIdx] = useState(0);
  const [reelIdx, setReelIdx] = useState(0);
  const [scrub, setScrub] = useState(42);
  const [playing, setPlaying] = useState(true);

  const activeCode = CODE_TABS[codeIdx];
  const activeGrade = GRADE_PRESETS[gradeIdx];
  const activeReel = STUDIO_BRAG_REELS[reelIdx];

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (activeCode.pct / 100) * circumference;

  return (
    <section
      id="studio"
      className="relative section-padding overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.14)" }}
    >
      <div className="absolute inset-0 pointer-events-none cyber-grid-bg opacity-35" />

      <div className="site-container relative z-10 space-y-16">
        {/* ── 1. Kinetic Marquee Typography Banner (matches video 00:07-00:08) ── */}
        <div className="relative py-8 overflow-hidden rounded-2xl border border-[#22d3ee]/20 bg-[#050e12]/80">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-10 whitespace-nowrap select-none"
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10">
                <span className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white">
                  INNOVATE
                </span>
                <span className="w-24 sm:w-32 h-12 sm:h-16 rounded-xl overflow-hidden border border-[#22d3ee]/40 inline-block flex-shrink-0">
                  <video
                    src="/videos/debtgraph-brag.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </span>
                <span className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight gradient-text">
                  CREATE
                </span>
                <span className="w-24 sm:w-32 h-12 sm:h-16 rounded-xl overflow-hidden border border-[#22d3ee]/40 inline-block flex-shrink-0">
                  <video
                    src="/videos/coresphere-brag.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </span>
                <span className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white/90">
                  EDIT &amp; AUTOMATE
                </span>
                <KeyframeDiamond color="#a78bfa" size={14} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── 2. Split-Screen Creative Studio & Live Code Workstation (matches 00:02-00:06) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Creative NLE Timeline & Color Wheels */}
          <div className="lg:col-span-6 rounded-2xl glass-panel p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-[11px] font-mono-hud text-[#22d3ee] uppercase">
                    Content &amp; Motion Studio
                  </p>
                  <div className="flex items-center gap-1">
                    <ToolBrandSymbol id="premiere" size={18} />
                    <ToolBrandSymbol id="aftereffects" size={18} />
                    <ToolBrandSymbol id="davinci" size={18} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FiScissors size={16} className="text-violet-400" />
                  Interactive Timeline &amp; Color Grade
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#22d3ee]/40 text-[#22d3ee] hover:bg-[#22d3ee] hover:text-[#03080a] transition-colors"
              >
                {playing ? <FiPause size={12} /> : <FiPlay size={12} />}
                {playing ? "Live" : "Paused"}
              </button>
            </div>

            {/* Preview Screen + Dual Color Wheels */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {STUDIO_BRAG_REELS.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setReelIdx(idx)}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-mono-hud border transition-colors ${
                      reelIdx === idx
                        ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                        : "border-white/10 bg-[#040a0d] text-slate-400 hover:text-white"
                    }`}
                  >
                    {reel.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-7 relative h-44 rounded-xl overflow-hidden border border-[#22d3ee]/30 bg-black">
                  <video
                    key={activeReel.video}
                    src={activeReel.video}
                    autoPlay={playing}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-black transition-all duration-300"
                    style={{ filter: activeGrade.filter }}
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 text-[10px] font-mono-hud text-[#22d3ee] border border-[#22d3ee]/30">
                    {activeReel.label} · LUT: {activeGrade.name}
                  </span>
                </div>

              {/* Dual Color Grading Wheels matching 00:02-00:08 */}
              <div className="sm:col-span-5 flex flex-col gap-3">
                <div className="flex items-center justify-center gap-3">
                  {[0, 1].map((w) => (
                    <motion.div
                      key={w}
                      animate={{ rotate: playing ? 360 : 0 }}
                      transition={{
                        duration: w === 0 ? 16 : 22,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-16 h-16 rounded-full p-1 border border-white/15 relative"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #22d3ee, #38bdf8, #818cf8, #f472b6, #facc15, #22d3ee)",
                      }}
                    >
                      <div className="w-full h-full rounded-full bg-[#071116]/85 flex items-center justify-center">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            background: activeGrade.accent,
                            boxShadow: `0 0 10px ${activeGrade.accent}`,
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {GRADE_PRESETS.map((g, i) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGradeIdx(i)}
                      className="px-2.5 py-1 rounded text-[10px] font-mono-hud border transition-colors"
                      style={{
                        background: gradeIdx === i ? "#22d3ee" : "rgba(3,8,10,0.7)",
                        color: gradeIdx === i ? "#03080a" : "#94a3b8",
                        borderColor: gradeIdx === i ? "#22d3ee" : "rgba(148,163,184,0.2)",
                      }}
                    >
                      {g.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            </div>

            {/* Interactive Multi-Track Timeline Scrubber */}
            <div className="rounded-xl p-3.5 border bg-[#040b0e] border-[#22d3ee]/20 space-y-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono-hud text-[#94a3b8]">
                <span className="flex items-center gap-1.5 text-[#22d3ee]">
                  <FiSliders size={11} /> TIMELINE // 00:{String(Math.floor(scrub * 0.59)).padStart(2, "0")}:14
                </span>
                <span>SCRUB TRACKS</span>
              </div>

              {/* Waveform track + Clickable Editing Keyframe Diamonds */}
              <div className="relative h-10 flex items-center gap-1 px-1 bg-[#071116] rounded-lg overflow-hidden">
                {WAVE_BARS.map((h, i) => {
                  const pct = (i / WAVE_BARS.length) * 100;
                  const passed = pct <= scrub;
                  return (
                    <span
                      key={i}
                      className="flex-1 rounded-full transition-colors"
                      style={{
                        height: `${h}%`,
                        background: passed ? "#22d3ee" : "rgba(148,163,184,0.25)",
                      }}
                    />
                  );
                })}
                {[18, 42, 76].map((kf) => (
                  <button
                    key={kf}
                    type="button"
                    onClick={() => setScrub(kf)}
                    title={`Jump to keyframe ${kf}%`}
                    aria-label={`Jump to keyframe ${kf}%`}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 p-1 cursor-pointer"
                    style={{ left: `${kf}%` }}
                  >
                    <KeyframeDiamond
                      color={Math.abs(scrub - kf) < 5 ? "#facc15" : "#a78bfa"}
                      size={8}
                      pulse={false}
                    />
                  </button>
                ))}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_#fff]"
                  style={{ left: `${scrub}%` }}
                />
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={scrub}
                onChange={(e) => setScrub(Number(e.target.value))}
                aria-label="Timeline scrubber"
                className="w-full accent-[#22d3ee]"
              />
            </div>
          </div>

          {/* Right: Live Code Editor & Animated Circular Gauge (matches 00:05-00:06) */}
          <div className="lg:col-span-6 rounded-2xl glass-panel p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono-hud text-[#22d3ee]">
                <FiTerminal size={14} />
                <span>LIVE CODE // ARCHITECTURE</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CODE_TABS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCodeIdx(i)}
                    className="px-2.5 py-1 rounded text-[11px] font-mono-hud border transition-colors"
                    style={{
                      background: codeIdx === i ? "rgba(34,211,238,0.18)" : "transparent",
                      borderColor: codeIdx === i ? "#22d3ee" : "rgba(148,163,184,0.2)",
                      color: codeIdx === i ? "#22d3ee" : "#94a3b8",
                    }}
                  >
                    {t.file}
                  </button>
                ))}
              </div>
            </div>

            {/* Syntax Code Terminal */}
            <div className="rounded-xl p-4 border bg-[#03080a] border-[#22d3ee]/20 font-mono-hud text-xs overflow-x-auto flex-1">
              <pre className="text-cyan-100 leading-relaxed whitespace-pre">
                {activeCode.code}
              </pre>
            </div>

            {/* Animated Circular Progress Gauge matching 00:05-00:06 */}
            <div className="flex items-center justify-between gap-4 p-4 rounded-xl border bg-[#040b0e] border-[#22d3ee]/20">
              <div>
                <p className="text-[11px] font-mono-hud text-[#22d3ee] uppercase">
                  {activeCode.label}
                </p>
                <p className="text-white font-semibold text-sm mt-0.5">
                  Production Automation Efficiency
                </p>
                <p className="text-[#94a3b8] text-xs mt-1">
                  Zero manual CRM entry · Automated anomaly &amp; RBAC checks
                </p>
              </div>

              <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke="rgba(34, 211, 238, 0.15)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke="#22d3ee"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset: dashOffset }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </svg>
                <span className="absolute text-lg font-bold font-mono-hud text-white">
                  {activeCode.pct}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
