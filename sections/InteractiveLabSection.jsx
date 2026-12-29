"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCpu,
  FiTrendingUp,
  FiShield,
  FiPlay,
  FiCheck,
  FiZap,
  FiRefreshCw,
} from "react-icons/fi";
import TechSpotlightBackdrop from "@/components/TechSpotlightBackdrop";

const PIPELINES = {
  crm: {
    label: "Zapier → Zoho CRM Lead Sync",
    subtitle: "Zero manual entry · Real-time UTM & variant attribution",
    steps: [
      { id: "ad", name: "Meta / Google Ad", meta: "utm_source=meta · 300K reach", ms: "0ms" },
      { id: "page", name: "React + GA4 Landing", meta: "4-step funnel tracked", ms: "42ms" },
      { id: "zap", name: "Zapier Webhook", meta: "Payload validated & enriched", ms: "190ms" },
      { id: "crm", name: "Zoho CRM Lead", meta: "Owner assigned + follow-up", ms: "310ms" },
    ],
    payload: `{
  "lead_id": "vw_8921",
  "source": "google_ads",
  "variant": "B_sip_calculator",
  "funnel_stage": "qualified_lead",
  "zoho_status": "synced_auto"
}`,
  },
  content: {
    label: "n8n + OpenAI / Claude Content Engine",
    subtitle: "Automated mutual fund & SIP drafts queued for human review",
    steps: [
      { id: "trigger", name: "n8n Topic Trigger", meta: "Weekly SIP & market briefs", ms: "0ms" },
      { id: "llm", name: "OpenAI + Claude APIs", meta: "Draft post, carousel & script", ms: "680ms" },
      { id: "guard", name: "Compliance Check", meta: "Tone & disclaimer guardrails", ms: "120ms" },
      { id: "review", name: "Human Review Queue", meta: "Ready to publish across IG/YT", ms: "45ms" },
    ],
    payload: `{
  "workflow": "n8n_sip_content_v3",
  "outputs": ["ig_carousel_7_slides", "reel_script_45s", "linkedin_post"],
  "models": ["gpt-4o", "claude-3.5-sonnet"],
  "status": "awaiting_human_review"
}`,
  },
};

const SHAP_FLAGS = [
  {
    id: "TXN-2841",
    vendor: "Apex Infra Supplies",
    amount: "₹4,82,500",
    score: 0.91,
    factors: [
      { label: "Graph cluster degree spike (NetworkX)", impact: "+0.38", color: "#38bdf8" },
      { label: "Invoice split below approval threshold", impact: "+0.31", color: "#38bdf8" },
      { label: "Off-cycle weekend timestamp", impact: "+0.22", color: "#FFB800" },
    ],
  },
  {
    id: "TXN-1904",
    vendor: "Metro Logistics Co.",
    amount: "₹1,18,000",
    score: 0.78,
    factors: [
      { label: "Duplicate invoice hash similarity", impact: "+0.44", color: "#38bdf8" },
      { label: "Historical vendor category drift", impact: "+0.21", color: "#FFB800" },
      { label: "Standard GST match", impact: "-0.09", color: "#22d3ee" },
    ],
  },
];

function computeStats(vA, cA, vB, cB) {
  const rateA = vA > 0 ? cA / vA : 0;
  const rateB = vB > 0 ? cB / vB : 0;
  const lift = rateA > 0 ? ((rateB - rateA) / rateA) * 100 : 0;
  const pPool = (cA + cB) / Math.max(1, vA + vB);
  const se = Math.sqrt(pPool * (1 - pPool) * (1 / Math.max(1, vA) + 1 / Math.max(1, vB)));
  const z = se > 0 ? Math.abs(rateB - rateA) / se : 0;
  // Approximate two-tailed p-value
  const pVal = Math.exp(-0.717 * z - 0.416 * z * z);
  return {
    rateA: (rateA * 100).toFixed(2),
    rateB: (rateB * 100).toFixed(2),
    lift: lift.toFixed(1),
    pVal: Math.min(0.999, Math.max(0.001, pVal)).toFixed(3),
    significant: pVal < 0.05,
  };
}

export default function InteractiveLabSection() {
  const [activeLab, setActiveLab] = useState("automation"); // "automation" | "growth" | "ml"
  const [pipelineKey, setPipelineKey] = useState("crm");
  const [activeStep, setActiveStep] = useState(3);
  const [running, setRunning] = useState(false);

  // LeadLift interactive A/B simulator state
  const [visitorsA, setVisitorsA] = useState(2500);
  const [convA, setConvA] = useState(48);
  const [visitorsB, setVisitorsB] = useState(2500);
  const [convB, setConvB] = useState(74);

  const [selectedTxn, setSelectedTxn] = useState(0);

  const stats = useMemo(
    () => computeStats(visitorsA, convA, visitorsB, convB),
    [visitorsA, convA, visitorsB, convB]
  );

  useEffect(() => {
    if (!running) return;
    const timers = [0, 1, 2, 3].map((stepIdx) =>
      setTimeout(() => {
        setActiveStep(stepIdx);
        if (stepIdx === 3) setRunning(false);
      }, stepIdx * 420)
    );
    return () => timers.forEach(clearTimeout);
  }, [running, pipelineKey]);

  const triggerRun = () => {
    setActiveStep(0);
    setRunning(true);
  };

  const pipeline = PIPELINES[pipelineKey];

  return (
    <section
      id="lab"
      className="relative z-10 overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.2)" }}
    >
      <TechSpotlightBackdrop className="section-padding">
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[440px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(34, 211, 238,0.06), rgba(56, 189, 248,0.03) 50%, transparent 75%)",
        }}
      />

      <div className="site-container relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className="text-[#22d3ee] text-[13px] tracking-[0.22em] uppercase font-mono-hud mb-3"
            >
              [interactive_sandbox]
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Test My{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Live Systems
              </span>
            </h2>
          </div>

          {/* Lab mode tabs */}
          <div
            className="inline-flex flex-wrap p-1 rounded-2xl sm:rounded-full border gap-1"
            style={{ background: "#0c0c0e", borderColor: "#222" }}
          >
            {[
              { id: "automation", label: "n8n & Zapier Flows", icon: FiCpu, color: "#22d3ee" },
              { id: "growth", label: "LeadLift A/B Lab", icon: FiTrendingUp, color: "#38bdf8" },
              { id: "ml", label: "DebtGraph SHAP", icon: FiShield, color: "#22d3ee" },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeLab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveLab(tab.id)}
                  className="relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                  style={{ color: active ? "#03080a" : "#999" }}
                >
                  {active && (
                    <motion.span
                      layoutId="interactive-lab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full"
                      style={{ background: tab.color }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon size={13} />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lab Workspace Card */}
        <div
          className="rounded-3xl border p-6 sm:p-8"
          style={{
            background: "linear-gradient(145deg, #071116 0%, #050c10 100%)",
            borderColor: "#1f1f24",
          }}
        >
          <AnimatePresence mode="wait">
            {activeLab === "automation" && (
              <motion.div
                key="automation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {Object.entries(PIPELINES).map(([key, item]) => (
                        <button
                          key={key}
                          onClick={() => {
                            setPipelineKey(key);
                            setActiveStep(3);
                            setRunning(false);
                          }}
                          className="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors"
                          style={{
                            borderColor: pipelineKey === key ? "#22d3ee" : "#252525",
                            background: pipelineKey === key ? "rgba(34, 211, 238,0.12)" : "transparent",
                            color: pipelineKey === key ? "#22d3ee" : "#888",
                          }}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-[#777]">{pipeline.subtitle}</p>
                  </div>

                  <button
                    onClick={triggerRun}
                    disabled={running}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-transform hover:scale-105 disabled:opacity-60 flex-shrink-0"
                    style={{ background: "#22d3ee", color: "#03080a" }}
                  >
                    {running ? <FiRefreshCw size={13} className="animate-spin" /> : <FiPlay size={13} />}
                    {running ? "Executing Workflow…" : "Run Simulation"}
                  </button>
                </div>

                {/* Node Flow */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pipeline.steps.map((step, idx) => {
                    const done = idx <= activeStep;
                    const current = idx === activeStep && running;
                    return (
                      <motion.div
                        key={step.id}
                        animate={{
                          borderColor: current
                            ? "#22d3ee"
                            : done
                            ? "rgba(34, 211, 238,0.4)"
                            : "#1e1e22",
                          background: done ? "rgba(34, 211, 238,0.05)" : "#0d0d0f",
                        }}
                        className="relative rounded-2xl p-4 border"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-[#666]">
                            NODE 0{idx + 1}
                          </span>
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                            style={{
                              background: done ? "#22d3ee" : "#1c1c20",
                              color: done ? "#03080a" : "#555",
                            }}
                          >
                            {done ? <FiCheck size={11} /> : idx + 1}
                          </span>
                        </div>
                        <p className="text-white text-sm font-semibold mb-1">{step.name}</p>
                        <p className="text-[#888] text-xs mb-2">{step.meta}</p>
                        <span className="text-[10px] font-mono text-[#22d3ee]">{step.ms}</span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Live Webhook Payload */}
                <div
                  className="rounded-2xl p-4 border font-mono text-xs overflow-x-auto"
                  style={{ background: "#070709", borderColor: "#1b1b20" }}
                >
                  <div className="flex items-center justify-between text-[11px] text-[#666] mb-2">
                    <span>WEBHOOK OUTPUT PAYLOAD</span>
                    <span className="text-[#22d3ee]">200 OK · Synced</span>
                  </div>
                  <pre className="text-[#b8f7e4] leading-relaxed">{pipeline.payload}</pre>
                </div>
              </motion.div>
            )}

            {activeLab === "growth" && (
              <motion.div
                key="growth"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h3
                      className="text-white font-bold text-lg mb-1"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      LeadLift Statistical Significance Simulator
                    </h3>
                    <p className="text-[#888] text-xs">
                      Adjust variant traffic and conversions to compute conversion lift and p-value like LeadLift&apos;s built-in experiment engine.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Variant A */}
                    <div className="rounded-2xl p-4 border space-y-3" style={{ background: "#060e12", borderColor: "#222" }}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">Variant A (Control)</span>
                        <span className="text-xs font-mono text-[#888]">{stats.rateA}% CVR</span>
                      </div>
                      <label className="block text-[11px] text-[#777]">
                        Visitors: <span className="text-white font-mono">{visitorsA}</span>
                        <input
                          type="range"
                          min={500}
                          max={5000}
                          step={100}
                          value={visitorsA}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setVisitorsA(v);
                            if (convA > v) setConvA(v);
                          }}
                          className="w-full accent-[#38bdf8] mt-1"
                        />
                      </label>
                      <label className="block text-[11px] text-[#777]">
                        Qualified Leads: <span className="text-white font-mono">{convA}</span>
                        <input
                          type="range"
                          min={10}
                          max={200}
                          value={convA}
                          onChange={(e) => setConvA(Number(e.target.value))}
                          className="w-full accent-[#38bdf8] mt-1"
                        />
                      </label>
                    </div>

                    {/* Variant B */}
                    <div className="rounded-2xl p-4 border space-y-3" style={{ background: "#060e12", borderColor: "rgba(34, 211, 238,0.28)" }}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#22d3ee]">Variant B (SIP Hook)</span>
                        <span className="text-xs font-mono text-[#22d3ee]">{stats.rateB}% CVR</span>
                      </div>
                      <label className="block text-[11px] text-[#777]">
                        Visitors: <span className="text-white font-mono">{visitorsB}</span>
                        <input
                          type="range"
                          min={500}
                          max={5000}
                          step={100}
                          value={visitorsB}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setVisitorsB(v);
                            if (convB > v) setConvB(v);
                          }}
                          className="w-full accent-[#22d3ee] mt-1"
                        />
                      </label>
                      <label className="block text-[11px] text-[#777]">
                        Qualified Leads: <span className="text-white font-mono">{convB}</span>
                        <input
                          type="range"
                          min={10}
                          max={200}
                          value={convB}
                          onChange={(e) => setConvB(Number(e.target.value))}
                          className="w-full accent-[#22d3ee] mt-1"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Output verdict */}
                <div
                  className="lg:col-span-5 rounded-2xl p-6 border space-y-4"
                  style={{
                    background: "#050c10",
                    borderColor: stats.significant ? "rgba(34, 211, 238,0.4)" : "#262626",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#777]">
                      GA4 Funnel Verdict
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-semibold"
                      style={{
                        background: stats.significant ? "rgba(34, 211, 238,0.14)" : "rgba(56, 189, 248,0.14)",
                        color: stats.significant ? "#22d3ee" : "#38bdf8",
                      }}
                    >
                      {stats.significant ? "Winner Confirmed (p < 0.05)" : "Keep Testing"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#111114] border border-[#1d1d22]">
                      <p className="text-[11px] text-[#777] mb-1">Relative Lift</p>
                      <p
                        className="text-2xl font-bold"
                        style={{
                          color: Number(stats.lift) >= 0 ? "#22d3ee" : "#38bdf8",
                          fontFamily: "var(--font-display)",
                        }}
                      >
                        {Number(stats.lift) >= 0 ? `+${stats.lift}%` : `${stats.lift}%`}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#111114] border border-[#1d1d22]">
                      <p className="text-[11px] text-[#777] mb-1">p-value</p>
                      <p
                        className="text-2xl font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {stats.pVal}
                      </p>
                    </div>
                  </div>

                  {/* 4-Step GA4 Funnel bar */}
                  <div className="space-y-2 pt-2">
                    <p className="text-[11px] text-[#666] uppercase tracking-wider">
                      4-Step GA4 Event Funnel
                    </p>
                    {[
                      { step: "1. Page View", pct: 100 },
                      { step: "2. Calculator Interaction", pct: 64 },
                      { step: "3. Lead Form Start", pct: 28 },
                      { step: "4. CRM Qualified Lead", pct: Math.min(25, Math.max(4, Number(stats.rateB) * 5)) },
                    ].map((f) => (
                      <div key={f.step} className="space-y-1">
                        <div className="flex justify-between text-[11px] text-[#999]">
                          <span>{f.step}</span>
                          <span className="font-mono">{f.pct.toFixed(0)}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#1a1a1f] overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            animate={{ width: `${f.pct}%` }}
                            style={{ background: "linear-gradient(90deg, #22d3ee, #38bdf8)" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeLab === "ml" && (
              <motion.div
                key="ml"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <h3
                    className="text-white font-bold text-lg"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    DebtGraph Flagged Transactions
                  </h3>
                  <p className="text-[#888] text-xs mb-4">
                    Select a flagged row from 3,000+ audited company transactions to inspect its SHAP feature attributions.
                  </p>
                  {SHAP_FLAGS.map((txn, idx) => {
                    const active = selectedTxn === idx;
                    return (
                      <button
                        key={txn.id}
                        onClick={() => setSelectedTxn(idx)}
                        className="w-full text-left p-4 rounded-2xl border transition-all"
                        style={{
                          background: active ? "rgba(56, 189, 248,0.08)" : "#060e12",
                          borderColor: active ? "#38bdf8" : "#1f1f24",
                        }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-mono text-[#38bdf8]">{txn.id}</span>
                          <span className="text-xs font-bold text-white">{txn.amount}</span>
                        </div>
                        <p className="text-sm font-semibold text-white">{txn.vendor}</p>
                        <p className="text-[11px] text-[#777] mt-1">
                          Anomaly Risk Score:{" "}
                          <span className="text-[#38bdf8] font-mono">{txn.score}</span>
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="lg:col-span-7 rounded-2xl p-6 border space-y-4"
                  style={{ background: "#050c10", borderColor: "#1f1f24" }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-[#22d3ee] uppercase tracking-wider flex items-center gap-1.5">
                        <FiZap size={12} /> SHAP Local Explanation
                      </span>
                      <h4 className="text-white font-semibold text-base mt-1">
                        {SHAP_FLAGS[selectedTxn].vendor} ({SHAP_FLAGS[selectedTxn].id})
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-[#666] block">Risk Probability</span>
                      <span
                        className="text-xl font-bold text-[#38bdf8]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {Math.round(SHAP_FLAGS[selectedTxn].score * 100)}%
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    {SHAP_FLAGS[selectedTxn].factors.map((factor) => {
                      const pct = Math.min(100, Math.abs(parseFloat(factor.impact)) * 180);
                      return (
                        <div key={factor.label} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-[#ccc]">{factor.label}</span>
                            <span className="font-mono" style={{ color: factor.color }}>
                              {factor.impact}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#151519] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.45 }}
                              className="h-full rounded-full"
                              style={{ background: factor.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      </TechSpotlightBackdrop>
    </section>
  );
}
