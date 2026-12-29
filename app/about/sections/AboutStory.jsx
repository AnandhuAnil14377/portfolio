"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiCpu,
  FiSliders,
  FiTerminal,
  FiZap,
  FiArrowUpRight,
  FiBarChart2,
  FiLayers,
} from "react-icons/fi";
import { RealBrandLogo } from "@/components/RealTechLogos";

const CAPABILITY_MODES = {
  "ai-automation": {
    id: "ai-automation",
    label: "AI & Automation",
    subtitle: "LLM Orchestration · n8n · Autonomous Funnels",
    badge: "SYS_MODULE // 01",
    highlights: [
      {
        chip: "n8n Agent Workflows",
        detail: "Automated WhatsApp, email, and CRM enrichment cutting qualification latency by 25% in LeadLift.",
      },
      {
        chip: "GPT-4 / Claude Scoring",
        detail: "Intent extraction, buyer-persona routing, and structured JSON output validation.",
      },
      {
        chip: "Webhook Pipelines",
        detail: "Zero-drop webhook orchestration syncing HubSpot, Postgres, and Slack alerts.",
      },
    ],
    dials: [
      { id: "orchestration", label: "n8n Agents", defaultVal: 94, color: "#22d3ee" },
      { id: "prompting", label: "LLM Routing", defaultVal: 91, color: "#38bdf8" },
      { id: "latency", label: "Webhook Sync", defaultVal: 89, color: "#06b6d4" },
    ],
    code: `// LeadLift Autonomous Qualification Pipeline
export async function qualifyLead(payload: LeadEvent) {
  const enriched = await n8n.trigger("lead-enrich", payload);
  const score = await llm.classify({
    intent: enriched.query,
    channel: enriched.utm_source, // GA4 + Meta CAPI
    threshold: 0.78,
  });
  return crm.routePriority(enriched.id, score); // -25% response time
}`,
    sparkline: [32, 45, 42, 64, 58, 79, 74, 92, 88, 96],
    buildBullets: [
      "Built LeadLift AI automation cutting qualification response delays by 25%",
      "Deployed Vanshi Wealth CRM & WhatsApp automation journeys",
      "Designed resilient fallback queues & telemetry alerts",
    ],
  },
  "growth-martech": {
    id: "growth-martech",
    label: "Growth & MarTech",
    subtitle: "CRO Experiments · GA4 · Meta Pixel & Attribution",
    badge: "SYS_MODULE // 02",
    highlights: [
      {
        chip: "Landing CRO (+38%)",
        detail: "Elevated Vanshi Wealth landing conversion rates by 38% via A/B copy and funnel restructuring.",
      },
      {
        chip: "GA4 + Meta Attribution",
        detail: "End-to-end event schemas tracking impression -> MQL -> booked call across Meta & Search.",
      },
      {
        chip: "Social Reach (+140%)",
        detail: "Scaled Coding Ninjas Campus Club student reach by 140% with data-backed content loops.",
      },
    ],
    dials: [
      { id: "cro", label: "Funnel CRO", defaultVal: 95, color: "#22d3ee" },
      { id: "analytics", label: "GA4 Events", defaultVal: 92, color: "#38bdf8" },
      { id: "campaigns", label: "Paid Loops", defaultVal: 87, color: "#0ea5e9" },
    ],
    code: `// Vanshi Wealth Conversion & Attribution Tracker
export function trackConversionStep(step: FunnelStage, user: Lead) {
  ga4.event("funnel_progression", {
    stage: step,
    campaign: user.utm_campaign,
    variant: user.ab_bucket,
  });
  return metaCapi.send({ event: step, liftEstimate: "+38%" });
}`,
    sparkline: [24, 38, 51, 49, 68, 72, 85, 81, 90, 95],
    buildBullets: [
      "Drove +38% landing page conversion rate lift at Vanshi Wealth Pvt. Ltd.",
      "Automated Krishna Constructions site inquiry & ops tracking",
      "Scaled Coding Ninjas campus engagement by +140%",
    ],
  },
  "tech-ml": {
    id: "tech-ml",
    label: "Full-Stack & ML",
    subtitle: "Next.js · FastAPI · SHAP Explainable AI",
    badge: "SYS_MODULE // 03",
    highlights: [
      {
        chip: "DebtGraph (SHAP ML)",
        detail: "Explainable credit-risk modeling in Python/FastAPI surfacing per-feature SHAP contributions.",
      },
      {
        chip: "CoreSphere ERP (Odoo)",
        detail: "Engineered multi-module ERP & inventory workflows during Odoo Hackathon 2026.",
      },
      {
        chip: "Client SaaS Delivery",
        detail: "Shipped high-speed production sites for Triton Hub and Shubham Enterprise.",
      },
    ],
    dials: [
      { id: "nextjs", label: "Next.js UI", defaultVal: 93, color: "#22d3ee" },
      { id: "fastapi", label: "FastAPI ML", defaultVal: 88, color: "#38bdf8" },
      { id: "shap", label: "SHAP XAI", defaultVal: 90, color: "#06b6d4" },
    ],
    code: `# DebtGraph Explainable Credit Risk Inference (FastAPI + SHAP)
@app.post("/predict/risk")
async def score_applicant(features: ApplicantVector):
    prob = risk_model.predict_proba([features.to_array()])[0][1]
    shap_values = explainer.shap_values(features.to_array())
    return {
        "default_probability": round(float(prob), 4),
        "top_drivers": format_shap_explanations(shap_values),
    }`,
    sparkline: [40, 44, 59, 63, 70, 77, 84, 89, 91, 94],
    buildBullets: [
      "Engineered DebtGraph FastAPI service with real-time SHAP feature explanations",
      "Shipped CoreSphere ERP at Odoo Hackathon 2026 + TransitOps routing prototype",
      "MCA (7.79 CGPA) & BCA (7.63 CGPA) foundations in DSA & systems",
    ],
  },
  "editing-design": {
    id: "editing-design",
    label: "Editing & Design",
    subtitle: "Premiere Pro · CapCut · VN · After Effects · Affinity · Canva",
    badge: "SYS_MODULE // 04",
    highlights: [
      {
        chip: "Reels (Pr / CapCut / VN)",
        detail:
          "Edited rhythm-synced vertical reels, speed-ramped B-roll, and dynamic captions driving 300K monthly reach.",
      },
      {
        chip: "Motion & Color (Ae / Resolve)",
        detail:
          "Built sleek UI explainer overlays in After Effects with unified Rec.709 cyber LUTs in DaVinci Resolve.",
      },
      {
        chip: "Design (Affinity / Canva)",
        detail:
          "Crafted high-CTR social carousels, thumbnails, and vector creative kits in Affinity and Canva.",
      },
    ],
    dials: [
      { id: "pacing", label: "Reels Pacing", defaultVal: 94, color: "#a78bfa" },
      { id: "colorgrade", label: "Color & LUTs", defaultVal: 89, color: "#22d3ee" },
      { id: "visuals", label: "Design Systems", defaultVal: 93, color: "#00c4cc" },
    ],
    code: `// Post-Production & Ad Creative Workflow
export async function shipCreativeBatch(campaign: Campaign) {
  const hook = await editSequence({ tool: "Premiere Pro + CapCut", fps: 60 });
  const ramp = await applySpeedCurve({ tool: "VN", ratio: "9:16" });
  const pack = await exportCarousel({ tools: ["Affinity", "Canva"] });
  return metaAds.publishVariant({ hook, ramp, pack, targetReach: "300K/mo" });
}`,
    sparkline: [36, 52, 60, 68, 76, 82, 87, 91, 93, 96],
    buildBullets: [
      "Produced ad reels, motion graphics, and carousels scaling reach to 300K/month",
      "Combined Premiere Pro, CapCut, and VN for rapid multi-platform delivery",
      "Built brand visuals and ad templates across Affinity and Canva",
    ],
  },
};

function RotaryDial({ label, value, color, onChange }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center rounded-xl border border-cyan-400/15 bg-[#040b0f]/90 p-3.5 transition-colors hover:border-cyan-400/35">
      <div className="relative h-20 w-20 flex items-center justify-center">
        <svg className="h-20 w-20 -rotate-90" viewBox="0 0 84 84">
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="6"
          />
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              filter: `drop-shadow(0 0 6px ${color}88)`,
              transition: "stroke-dashoffset 0.25s ease",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono-hud text-sm font-bold text-white tabular-nums">
            {value}%
          </span>
        </div>
      </div>

      <span className="mt-1.5 font-mono-hud text-[11px] font-medium text-cyan-200 text-center">
        {label}
      </span>

      <input
        type="range"
        min="40"
        max="100"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} tuning slider`}
        className="mt-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-cyan-400"
      />
    </div>
  );
}

export default function AboutStory() {
  const [activeModeKey, setActiveModeKey] = useState("ai-automation");
  const [activeChipIdx, setActiveChipIdx] = useState(0);
  const [showLiveCode, setShowLiveCode] = useState(true);
  const [dialValues, setDialValues] = useState({
    orchestration: 94,
    prompting: 91,
    latency: 89,
    cro: 95,
    analytics: 92,
    campaigns: 87,
    nextjs: 93,
    fastapi: 88,
    shap: 90,
    pacing: 94,
    colorgrade: 89,
    visuals: 93,
  });

  const activeMode = CAPABILITY_MODES[activeModeKey];
  const activeHighlight =
    activeMode.highlights[activeChipIdx] || activeMode.highlights[0];

  const handleModeChange = (key) => {
    setActiveModeKey(key);
    setActiveChipIdx(0);
  };

  const handleDialChange = (id, val) => {
    setDialValues((prev) => ({ ...prev, [id]: val }));
  };

  // Build dynamic SVG polyline points from sparkline + average dial tuning
  const avgDial = Math.round(
    activeMode.dials.reduce(
      (acc, d) => acc + (dialValues[d.id] ?? d.defaultVal),
      0
    ) / activeMode.dials.length
  );
  const sparkPoints = activeMode.sparkline
    .map((pt, idx) => {
      const x = (idx / (activeMode.sparkline.length - 1)) * 280;
      const tuned = Math.min(98, Math.max(12, pt + (avgDial - 90) * 0.45));
      const y = 64 - (tuned / 100) * 54;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <section
      id="capabilities"
      className="section-padding border-b border-cyan-500/15 bg-[#03080a] dot-matrix-bg"
    >
      <div className="site-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono-hud text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              02 // INTERACTIVE CAPABILITY CONSOLE
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Systems, Growth Loops &amp; <span className="gradient-text">Engineering</span>
            </h2>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Capability Modules"
            className="flex flex-wrap gap-2 rounded-xl border border-cyan-400/20 bg-[#071116] p-1.5"
          >
            {Object.values(CAPABILITY_MODES).map((mode) => {
              const selected = mode.id === activeModeKey;
              const tabLogo =
                mode.id === "ai-automation"
                  ? "OpenAI API"
                  : mode.id === "growth-martech"
                  ? "GA4"
                  : mode.id === "tech-ml"
                  ? "Python"
                  : "CapCut";
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleModeChange(mode.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono-hud text-xs tracking-wider transition-all ${
                    selected
                      ? "bg-cyan-400 text-[#031015] font-semibold shadow-[0_0_16px_rgba(34,211,238,0.4)]"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-cyan-300"
                  }`}
                >
                  <RealBrandLogo name={tabLogo} size={14} />
                  {mode.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Split Console: Left Capability Dials & Chips | Right TECH & BUILDS */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Panel: Interactive Capability Cards & Rotary Dials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 rounded-2xl border border-cyan-400/20 bg-[#071116]/90 p-6 shadow-[0_0_32px_rgba(34,211,238,0.08)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <FiSliders className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono-hud text-xs tracking-[0.16em] text-cyan-300 uppercase">
                    Interactive Capability Cards
                  </span>
                </div>
                <span className="font-mono-hud text-[10px] text-slate-400">
                  {activeMode.badge}
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-400">
                {activeMode.subtitle} — select any capability node or adjust parameter dials below.
              </p>

              {/* Clickable Capability Nodes */}
              <div className="mt-4 flex flex-wrap gap-2">
                {activeMode.highlights.map((item, idx) => {
                  const chipLogo =
                    activeModeKey === "ai-automation"
                      ? ["n8n", "OpenAI API", "Zapier"][idx]
                      : activeModeKey === "growth-martech"
                      ? ["Meta Ads Manager", "GA4", "Zoho CRM"][idx]
                      : activeModeKey === "tech-ml"
                      ? ["Python", "FastAPI", "React.js"][idx]
                      : ["CapCut", "After Effects", "Canva"][idx];
                  return (
                    <button
                      key={item.chip}
                      type="button"
                      onClick={() => setActiveChipIdx(idx)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono-hud text-xs transition-all ${
                        idx === activeChipIdx
                          ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                          : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-cyan-400/35"
                      }`}
                    >
                      <RealBrandLogo name={chipLogo} size={14} />
                      {item.chip}
                    </button>
                  );
                })}
              </div>

              {/* Active Capability Detail Readout */}
              <div className="mt-4 rounded-xl border border-cyan-400/20 bg-[#040a0d] p-4">
                <div className="flex items-center gap-2 font-mono-hud text-[10px] tracking-widest text-cyan-400 uppercase">
                  <FiZap className="h-3.5 w-3.5" />
                  <span>Verified Field Output</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeHighlight.detail}
                </p>
              </div>
            </div>

            {/* 3 Interactive Rotary Parameter Dials */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between font-mono-hud text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                <span>Execution Calibration Dials</span>
                <span className="text-cyan-300">AVG OUTPUT: {avgDial}%</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {activeMode.dials.map((dial) => (
                  <RotaryDial
                    key={dial.id}
                    label={dial.label}
                    value={dialValues[dial.id] ?? dial.defaultVal}
                    color={dial.color}
                    onChange={(val) => handleDialChange(dial.id, val)}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: TECH & BUILDS Live Terminal + Sparkline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 rounded-2xl border border-cyan-400/20 bg-[#071116]/90 p-6 shadow-[0_0_32px_rgba(34,211,238,0.08)] flex flex-col justify-between"
          >
            <div>
              {/* Header & Toggle Switch */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <FiCpu className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono-hud text-xs tracking-[0.16em] text-cyan-300 uppercase">
                    TECH &amp; BUILDS // WORKSTATION
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={showLiveCode}
                  onClick={() => setShowLiveCode((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-[#040a0d] px-3 py-1 font-mono-hud text-[11px] text-cyan-200 transition-colors hover:border-cyan-400/60"
                >
                  <FiTerminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{showLiveCode ? "Code View: ON" : "Specs View: ON"}</span>
                </button>
              </div>

              {/* Code or Architecture Breakdown */}
              <div className="mt-4">
                {showLiveCode ? (
                  <div className="overflow-hidden rounded-xl border border-cyan-400/20 bg-[#030709]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#060f14] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                      </div>
                      <span className="font-mono-hud text-[10px] text-slate-400">
                        {activeMode.id}.pipeline
                      </span>
                    </div>
                    <pre className="p-4 font-mono-hud text-xs leading-relaxed text-cyan-100 whitespace-pre-wrap break-words">
                      <code>{activeMode.code}</code>
                    </pre>
                  </div>
                ) : (
                  <div className="space-y-2.5 rounded-xl border border-cyan-400/20 bg-[#040a0d] p-4">
                    <div className="flex items-center gap-2 font-mono-hud text-[10px] tracking-widest text-cyan-400 uppercase mb-2">
                      <FiLayers className="h-3.5 w-3.5" />
                      <span>Shipped Architecture Milestones</span>
                    </div>
                    {activeMode.buildBullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-sm text-slate-200"
                      >
                        <FiZap className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-400" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Glowing Cyan Telemetry Sparkline */}
            <div className="mt-5 rounded-xl border border-cyan-400/15 bg-[#040b0f] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 font-mono-hud text-[11px] text-cyan-300">
                  <FiBarChart2 className="h-3.5 w-3.5" />
                  <span>SYSTEM EFFICIENCY CURVE</span>
                </div>
                <span className="font-mono-hud text-[10px] text-slate-400">
                  Last Synced: LIVE · {avgDial}.0 INDEX
                </span>
              </div>

              <svg
                viewBox="0 0 280 70"
                className="h-16 w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="aboutSparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon
                  points={`0,70 ${sparkPoints} 280,70`}
                  fill="url(#aboutSparkFill)"
                />
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={sparkPoints}
                  style={{ filter: "drop-shadow(0 0 6px rgba(34,211,238,0.65))" }}
                />
              </svg>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <span className="text-xs text-slate-400">
                  MCA &amp; BCA CS Foundation + Real Revenue/CRO Execution
                </span>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  View Projects <FiArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
