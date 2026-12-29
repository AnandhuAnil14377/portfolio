"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiBox,
  FiGlobe,
  FiShield,
  FiTrendingUp,
  FiSliders,
  FiArrowUpRight,
  FiActivity,
} from "react-icons/fi";

const CommandCenter3DCanvas = dynamic(
  () => import("@/components/CommandCenter3DCanvas"),
  { ssr: false }
);

const MODES = [
  {
    id: "city",
    label: "CoreSphere SaaS",
    badge: "3D Architecture",
    icon: FiBox,
    client: "CoreSphere & TransitOps",
    year: "2025–2026",
    role: "Full-Stack SaaS Architect",
    stack: "React · TypeScript · Node · MongoDB",
    metricVal: "tenantId",
    metricSub: "RBAC Isolation",
    tooltip: {
      title: "Multi-Tenant Node",
      lines: [
        "Data Stream: Active",
        "Isolation: tenantId",
        "Latency: 24ms",
        "Security: JWT + RBAC",
      ],
    },
  },
  {
    id: "globe",
    label: "Vanshi 300K Reach",
    badge: "3D Growth Globe",
    icon: FiGlobe,
    client: "Vanshi Wealth Pvt. Ltd.",
    year: "2025–Present",
    role: "AI Growth Engineer",
    stack: "React · Meta/Google Ads · Zapier · n8n",
    metricVal: "300K",
    metricSub: "Monthly Reach",
    tooltip: {
      title: "Acquisition Stream",
      lines: [
        "Monthly Reach: 300,000+",
        "Visitors: ~50K / month",
        "CRM Sync: Zoho Auto",
        "Content: n8n + Claude",
      ],
    },
  },
  {
    id: "ml",
    label: "DebtGraph SHAP",
    badge: "Explainable ML",
    icon: FiShield,
    client: "Krishna Constructions",
    year: "2024–Present",
    role: "ML & Systems Builder",
    stack: "Python · Scikit-learn · SHAP · NetworkX",
    metricVal: "3,000+",
    metricSub: "Txns Audited",
  },
  {
    id: "ab",
    label: "LeadLift A/B Lab",
    badge: "Funnel Analytics",
    icon: FiTrendingUp,
    client: "LeadLift Growth Engine",
    year: "2025",
    role: "MarTech Engineer",
    stack: "JavaScript · GA4 · UTM · Zapier",
    metricVal: "p<0.05",
    metricSub: "Lift Calculator",
  },
];

const SHAP_ROWS = [
  {
    id: "TXN-2841",
    vendor: "Apex Infra Supplies",
    amount: "₹4,82,500",
    risk: 91,
    factors: [
      { label: "NetworkX cluster degree spike", val: "+0.38", pct: 86 },
      { label: "Invoice split below threshold", val: "+0.31", pct: 70 },
      { label: "Off-cycle weekend timestamp", val: "+0.22", pct: 50 },
    ],
  },
  {
    id: "TXN-1904",
    vendor: "Metro Logistics Co.",
    amount: "₹1,18,000",
    risk: 78,
    factors: [
      { label: "Duplicate invoice hash match", val: "+0.44", pct: 92 },
      { label: "Vendor category drift", val: "+0.21", pct: 48 },
      { label: "Standard GST verified", val: "-0.09", pct: 22 },
    ],
  },
];

const RIGHT_SKILLS = [
  { name: "AI & Automation (n8n / LLM)", pct: 92 },
  { name: "Growth & MarTech (GA4 / Ads)", pct: 90 },
  { name: "React / TypeScript / Node.js", pct: 90 },
  { name: "Python / Scikit-learn / SHAP", pct: 85 },
  { name: "MongoDB / PostgreSQL / SQL", pct: 84 },
];

export default function CommandCenterSection() {
  const [activeMode, setActiveMode] = useState("city");
  const [speed, setSpeed] = useState(0.4);
  const [zoom, setZoom] = useState(0.6);
  const [showPin, setShowPin] = useState(true);
  const [selectedTxn, setSelectedTxn] = useState(0);

  // LeadLift simulator
  const [vA, setVA] = useState(2500);
  const [cA, setCA] = useState(48);
  const [vB, setVB] = useState(2500);
  const [cB, setCB] = useState(74);

  const abStats = useMemo(() => {
    const rA = vA > 0 ? cA / vA : 0;
    const rB = vB > 0 ? cB / vB : 0;
    const lift = rA > 0 ? ((rB - rA) / rA) * 100 : 0;
    const pPool = (cA + cB) / Math.max(1, vA + vB);
    const se = Math.sqrt(
      pPool * (1 - pPool) * (1 / Math.max(1, vA) + 1 / Math.max(1, vB))
    );
    const z = se > 0 ? Math.abs(rB - rA) / se : 0;
    const pVal = Math.min(0.999, Math.max(0.001, Math.exp(-0.717 * z - 0.416 * z * z)));
    return {
      rA: (rA * 100).toFixed(2),
      rB: (rB * 100).toFixed(2),
      lift: lift.toFixed(1),
      pVal: pVal.toFixed(3),
      sig: pVal < 0.05,
    };
  }, [vA, cA, vB, cB]);

  const current = MODES.find((m) => m.id === activeMode) || MODES[0];

  return (
    <section
      id="command-center"
      className="relative section-padding overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.14)" }}
    >
      <div className="absolute inset-0 pointer-events-none dot-matrix-bg opacity-45" />

      <div className="site-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[#22d3ee] font-mono-hud text-xs uppercase tracking-[0.22em] mb-2">
              Interactive Project Inspector
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              3D Systems{" "}
              <span className="gradient-text">Command Center</span>
            </h2>
          </div>
          <p className="text-[#94a3b8] text-xs sm:text-sm max-w-md">
            Switch modules on the left rail to inspect live 3D infrastructure, global ad
            reach, explainable ML flags, and A/B conversion math.
          </p>
        </div>

        {/* ── Futuristic Workstation Window (matches video 00:16–00:29) ── */}
        <div className="rounded-2xl glass-panel overflow-hidden">
          {/* Top Window Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b"
            style={{
              background: "rgba(3, 8, 10, 0.85)",
              borderColor: "rgba(34, 211, 238, 0.2)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <span className="font-mono-hud text-xs text-white">
                Portfolio // {current.label}
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono-hud bg-[#22d3ee]/15 text-[#22d3ee]">
                {current.badge}
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono-hud text-[#94a3b8]">
              <span className="flex items-center gap-1.5 text-[#22d3ee]">
                <FiActivity size={12} /> LIVE TELEMETRY
              </span>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#22d3ee] text-[#03080a] font-semibold hover:opacity-90 transition-opacity"
              >
                All Projects <FiArrowUpRight size={12} />
              </Link>
            </div>
          </div>

          {/* Main 12-Col Workstation Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Far-Left Tool Rail + Metadata */}
            <div
              className="lg:col-span-3 border-b lg:border-b-0 lg:border-r p-4 sm:p-5 flex flex-col justify-between gap-5"
              style={{ borderColor: "rgba(34, 211, 238, 0.16)", background: "rgba(5, 13, 17, 0.7)" }}
            >
              <div>
                <p className="font-mono-hud text-[10px] text-[#22d3ee] uppercase mb-3">
                  Select Module
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                  {MODES.map((m) => {
                    const Icon = m.icon;
                    const active = activeMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setActiveMode(m.id)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-all duration-200"
                        style={{
                          background: active
                            ? "rgba(34, 211, 238, 0.14)"
                            : "rgba(7, 17, 22, 0.6)",
                          borderColor: active
                            ? "#22d3ee"
                            : "rgba(148, 163, 184, 0.15)",
                          color: active ? "#ffffff" : "#94a3b8",
                        }}
                      >
                        <Icon
                          size={15}
                          style={{ color: active ? "#22d3ee" : "#64748b" }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{m.label}</p>
                          <p className="text-[10px] opacity-70 truncate">{m.badge}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Specs + Sparkline matching left sidebar in video */}
              <div
                className="rounded-xl p-4 border space-y-3"
                style={{
                  background: "rgba(3, 8, 10, 0.75)",
                  borderColor: "rgba(34, 211, 238, 0.16)",
                }}
              >
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748b]">Client:</span>
                    <span className="text-white font-medium text-right truncate">{current.client}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748b]">Year:</span>
                    <span className="text-[#22d3ee] font-mono-hud">{current.year}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748b]">Role:</span>
                    <span className="text-slate-300 text-right truncate">{current.role}</span>
                  </div>
                </div>

                <div className="pt-2 border-t flex items-center justify-between gap-3" style={{ borderColor: "rgba(148,163,184,0.12)" }}>
                  <div>
                    <p className="text-lg font-bold text-[#22d3ee] font-mono-hud leading-none">
                      {current.metricVal}
                    </p>
                    <p className="text-[10px] text-[#94a3b8] mt-1">{current.metricSub}</p>
                  </div>
                  {/* Mini cyan sparkline */}
                  <svg width="86" height="28" viewBox="0 0 86 28" fill="none">
                    <polyline
                      points="2,24 16,18 28,21 44,10 58,14 72,5 84,7"
                      stroke="#22d3ee"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Center Interactive 3D / Data Viewport */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-[#03090c] relative min-h-[410px]">
              {(activeMode === "city" || activeMode === "globe") && (
                <>
                  <div className="relative flex-1 min-h-[330px]">
                    <CommandCenter3DCanvas
                      mode={activeMode}
                      speed={speed}
                      zoom={zoom}
                    />

                    {/* Interactive HUD Pin Tooltip (matches video 00:21 & 00:27) */}
                    {showPin && current.tooltip && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute top-6 right-5 rounded-xl p-3.5 border backdrop-blur-md max-w-[210px] z-10"
                        style={{
                          background: "rgba(5, 16, 22, 0.86)",
                          borderColor: "rgba(34, 211, 238, 0.55)",
                          boxShadow: "0 0 28px rgba(34, 211, 238, 0.2)",
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold text-[#22d3ee] font-mono-hud">
                            {current.tooltip.title}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-ping" />
                        </div>
                        <ul className="space-y-0.5 text-[10px] font-mono-hud text-slate-200">
                          {current.tooltip.lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}

                    {/* Bottom-right animated reach readout on Globe mode */}
                    {activeMode === "globe" && (
                      <div className="absolute bottom-4 left-5 px-3.5 py-2 rounded-lg border bg-black/75 border-[#22d3ee]/40">
                        <p className="text-[10px] font-mono-hud text-[#94a3b8]">
                          ACTIVE AD REACH
                        </p>
                        <p className="text-lg font-bold font-mono-hud text-white">
                          300,000+ <span className="text-[#22d3ee] text-xs">/ MO</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Bottom Interactive Telemetry Controls */}
                  <div
                    className="px-4 py-3 border-t flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-hud"
                    style={{
                      borderColor: "rgba(34, 211, 238, 0.16)",
                      background: "rgba(6, 15, 20, 0.85)",
                    }}
                  >
                    <label className="flex items-center gap-2 text-[#94a3b8]">
                      <FiSliders size={12} className="text-[#22d3ee]" />
                      <span>Orbit</span>
                      <input
                        type="range"
                        min={0}
                        max={1.2}
                        step={0.05}
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        className="w-20 accent-[#22d3ee]"
                      />
                    </label>
                    <label className="flex items-center gap-2 text-[#94a3b8]">
                      <span>Scale</span>
                      <input
                        type="range"
                        min={0.1}
                        max={1.1}
                        step={0.05}
                        value={zoom}
                        onChange={(e) => setZoom(Number(e.target.value))}
                        className="w-20 accent-[#22d3ee]"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPin((p) => !p)}
                      className="px-2.5 py-1 rounded border text-[10px] transition-colors"
                      style={{
                        borderColor: showPin ? "#22d3ee" : "#334155",
                        color: showPin ? "#22d3ee" : "#94a3b8",
                      }}
                    >
                      HUD Pin: {showPin ? "ON" : "OFF"}
                    </button>
                  </div>
                </>
              )}

              {activeMode === "ml" && (
                <div className="p-6 flex-1 flex flex-col justify-center space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono-hud text-[#22d3ee]">
                        DEBTGRAPH // EXPLAINABLE FRAUD ML
                      </p>
                      <h3 className="text-lg font-bold text-white mt-0.5">
                        SHAP Feature Attribution Inspector
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-[#22d3ee]/15 text-[#22d3ee] text-xs font-mono-hud">
                      3,000+ Txns
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SHAP_ROWS.map((row, idx) => (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => setSelectedTxn(idx)}
                        className="p-3.5 rounded-xl border text-left transition-all"
                        style={{
                          background:
                            selectedTxn === idx
                              ? "rgba(34, 211, 238, 0.12)"
                              : "rgba(7, 17, 22, 0.7)",
                          borderColor:
                            selectedTxn === idx
                              ? "#22d3ee"
                              : "rgba(148, 163, 184, 0.18)",
                        }}
                      >
                        <div className="flex justify-between text-xs font-mono-hud mb-1">
                          <span className="text-[#22d3ee]">{row.id}</span>
                          <span className="text-white">{row.amount}</span>
                        </div>
                        <p className="text-sm font-semibold text-white">{row.vendor}</p>
                        <p className="text-[11px] text-[#94a3b8] mt-0.5">
                          Risk Score: <span className="text-[#22d3ee]">{row.risk}%</span>
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl p-4 border bg-[#050e12] border-[#22d3ee]/25 space-y-3">
                    {SHAP_ROWS[selectedTxn].factors.map((f) => (
                      <div key={f.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-200">{f.label}</span>
                          <span className="font-mono-hud text-[#22d3ee]">{f.val}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${f.pct}%` }}
                            className="h-full rounded-full bg-[#22d3ee]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeMode === "ab" && (
                <div className="p-6 flex-1 flex flex-col justify-center space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-mono-hud text-[#22d3ee]">
                        LEADLIFT // 4-STEP GA4 FUNNEL
                      </p>
                      <h3 className="text-lg font-bold text-white mt-0.5">
                        Live A/B Significance Calculator
                      </h3>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono-hud font-semibold"
                      style={{
                        background: abStats.sig
                          ? "rgba(34,211,238,0.18)"
                          : "rgba(148,163,184,0.15)",
                        color: abStats.sig ? "#22d3ee" : "#cbd5e1",
                      }}
                    >
                      {abStats.sig ? "Winner (p < 0.05)" : "Keep Testing"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl border bg-[#050e12] border-slate-800 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-semibold">Variant A</span>
                        <span className="font-mono-hud text-slate-400">{abStats.rA}%</span>
                      </div>
                      <label className="block text-[11px] text-[#94a3b8]">
                        Visitors: {vA}
                        <input
                          type="range"
                          min={500}
                          max={5000}
                          step={100}
                          value={vA}
                          onChange={(e) => setVA(Number(e.target.value))}
                          className="w-full accent-[#38bdf8] mt-1"
                        />
                      </label>
                      <label className="block text-[11px] text-[#94a3b8]">
                        Leads: {cA}
                        <input
                          type="range"
                          min={10}
                          max={200}
                          value={cA}
                          onChange={(e) => setCA(Number(e.target.value))}
                          className="w-full accent-[#38bdf8] mt-1"
                        />
                      </label>
                    </div>

                    <div className="p-3.5 rounded-xl border bg-[#050e12] border-[#22d3ee]/40 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#22d3ee] font-semibold">Variant B</span>
                        <span className="font-mono-hud text-[#22d3ee]">{abStats.rB}%</span>
                      </div>
                      <label className="block text-[11px] text-[#94a3b8]">
                        Visitors: {vB}
                        <input
                          type="range"
                          min={500}
                          max={5000}
                          step={100}
                          value={vB}
                          onChange={(e) => setVB(Number(e.target.value))}
                          className="w-full accent-[#22d3ee] mt-1"
                        />
                      </label>
                      <label className="block text-[11px] text-[#94a3b8]">
                        Leads: {cB}
                        <input
                          type="range"
                          min={10}
                          max={200}
                          value={cB}
                          onChange={(e) => setCB(Number(e.target.value))}
                          className="w-full accent-[#22d3ee] mt-1"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-[#071116] border border-[#22d3ee]/20 text-center">
                      <p className="text-[10px] text-[#94a3b8] uppercase">Relative Lift</p>
                      <p className="text-2xl font-bold text-[#22d3ee] font-mono-hud">
                        {Number(abStats.lift) >= 0 ? `+${abStats.lift}%` : `${abStats.lift}%`}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#071116] border border-[#22d3ee]/20 text-center">
                      <p className="text-[10px] text-[#94a3b8] uppercase">p-Value</p>
                      <p className="text-2xl font-bold text-white font-mono-hud">
                        {abStats.pVal}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel: Skills Bars & Circular KPI Gauges (matches video 00:17–00:29) */}
            <div
              className="lg:col-span-3 border-t lg:border-t-0 lg:border-l p-4 sm:p-5 flex flex-col justify-between gap-5"
              style={{ borderColor: "rgba(34, 211, 238, 0.16)", background: "rgba(5, 13, 17, 0.7)" }}
            >
              <div>
                <p className="font-mono-hud text-[10px] text-[#22d3ee] uppercase mb-3">
                  Skills Matrix
                </p>
                <div className="space-y-3">
                  {RIGHT_SKILLS.map((s) => (
                    <div key={s.name} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-200 truncate pr-2">{s.name}</span>
                        <span className="font-mono-hud text-[#22d3ee]">{s.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800/80 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${s.pct}%`,
                            background: "linear-gradient(90deg, #06b6d4, #67e8f9)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Circular KPI Rings matching bottom-right of video */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t" style={{ borderColor: "rgba(148,163,184,0.12)" }}>
                {[
                  { pct: 95, label: "AI Ops" },
                  { pct: 92, label: "Funnels" },
                  { pct: 88, label: "ML/SaaS" },
                ].map((g) => (
                  <div
                    key={g.label}
                    className="rounded-xl p-2.5 border text-center"
                    style={{
                      background: "rgba(3, 8, 10, 0.8)",
                      borderColor: "rgba(34, 211, 238, 0.18)",
                    }}
                  >
                    <p className="text-sm font-bold font-mono-hud text-[#22d3ee]">
                      {g.pct}%
                    </p>
                    <p className="text-[10px] text-[#94a3b8] mt-0.5">{g.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
