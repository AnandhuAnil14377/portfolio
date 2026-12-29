"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiLayers,
  FiArrowUpRight,
  FiCpu,
  FiTerminal,
  FiZap,
  FiExternalLink,
} from "react-icons/fi";
import { FALLBACK_PROJECTS, SKILL_PILLARS } from "@/data/portfolioData";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";
import {
  RealBrandLogo,
  ABOUT_LOGO_SHOWCASE,
  getToolMeta,
} from "@/components/RealTechLogos";

const HYBRID_TABS = [
  { id: "all", label: "All" },
  { id: "ai-growth", label: "AI & Growth" },
  { id: "tech-ml", label: "Tech & ML" },
  { id: "hybrid", label: "Hybrid" },
];

const ARSENAL_FILTERS = [
  { id: "All", label: "All Tools" },
  { id: "AI", label: "AI & Agents" },
  { id: "Growth", label: "Growth & MarTech" },
  { id: "Engineering", label: "Engineering & ML" },
  { id: "Editing", label: "Editing & Design" },
];

const SHOWCASE_META = {
  leadlift: {
    group: "ai-growth",
    tag: "A/B LAB · GA4 CRO",
    video: "/videos/leadlift-brag.mp4",
    telemetry: "GA4 -> Z-Test -> Zapier CRM",
    signal: "p < 0.05 Winner",
  },
  "vanshi-growth": {
    group: "hybrid",
    tag: "300K REACH · MARTECH",
    video: "/videos/vanshi-wealth-pipeline-brag.mp4",
    telemetry: "React + Meta Ads + n8n",
    signal: "300K Monthly Reach",
  },
  debtgraph: {
    group: "tech-ml",
    tag: "EXPLAINABLE ML · SHAP",
    video: "/videos/debtgraph-brag.mp4",
    telemetry: "Python -> SHAP -> NetworkX",
    signal: "3,000+ Txns Audited",
  },
  "funddesk-ai": {
    group: "ai-growth",
    tag: "RAG AGENT · GUARDRAILS",
    video: "/videos/funddesk-ai-brag.mp4",
    telemetry: "Python -> RAG -> Citations",
    signal: "FinTech Guardrails",
  },
  coresphere: {
    group: "hybrid",
    tag: "MULTI-TENANT SAAS ERP",
    video: "/videos/coresphere-brag.mp4",
    telemetry: "TypeScript · RBAC · MongoDB",
    signal: "tenantId Isolation",
  },
  transitops: {
    group: "hybrid",
    tag: "MERN FLEET PLATFORM",
    video: "/videos/transitops-brag.mp4",
    telemetry: "React · Node · JWT Auth",
    signal: "Live KPI Ops",
  },
  twiggygenie: {
    group: "tech-ml",
    tag: "TYPESCRIPT PRODUCT",
    video: "/videos/twiggy-genie-brag.mp4",
    telemetry: "TypeScript · Modular UI",
    signal: "Open Source",
  },
};

export default function AboutTools() {
  const [activeGroup, setActiveGroup] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [arsenalFilter, setArsenalFilter] = useState("All");
  const [inspectedTool, setInspectedTool] = useState("OpenAI API");

  const cards = useMemo(() => {
    const featuredSlugs = [
      "leadlift",
      "vanshi-growth",
      "debtgraph",
      "funddesk-ai",
      "coresphere",
      "transitops",
      "twiggygenie",
    ];
    const picked = featuredSlugs
      .map((slug) => FALLBACK_PROJECTS.find((p) => p.slug === slug || p._id === slug))
      .filter(Boolean);

    const pool = picked.length > 0 ? picked : FALLBACK_PROJECTS.slice(0, 5);
    if (activeGroup === "all") return pool.slice(0, 3);
    return pool.filter((p) => {
      const meta = SHOWCASE_META[p._id] || SHOWCASE_META[p.slug];
      return meta?.group === activeGroup;
    });
  }, [activeGroup]);

  const filteredLogos = useMemo(() => {
    if (arsenalFilter === "All") return ABOUT_LOGO_SHOWCASE;
    return ABOUT_LOGO_SHOWCASE.filter(
      (item) => getToolMeta(item.name).category === arsenalFilter
    );
  }, [arsenalFilter]);

  const inspectedMeta = getToolMeta(inspectedTool);
  const inspectedEntry =
    ABOUT_LOGO_SHOWCASE.find((item) => item.name === inspectedTool) ||
    ABOUT_LOGO_SHOWCASE[0];

  return (
    <section
      id="tools"
      className="section-padding border-b border-cyan-500/15 bg-[#03080a] cyber-grid-bg"
    >
      <div className="site-container space-y-16">
        {/* Part 1: Filterable Hybrid Project Cards */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mb-8 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="font-mono-hud text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
                04 // HYBRID SYSTEM ARCHIVE
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Featured Systems &amp; <span className="gradient-text">Proof of Work</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter showcase systems"
              className="flex flex-wrap gap-2 rounded-xl border border-cyan-400/20 bg-[#071116] p-1.5"
            >
              {HYBRID_TABS.map((tab) => {
                const selected = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveGroup(tab.id)}
                    className={`rounded-lg px-3.5 py-1.5 font-mono-hud text-xs transition-all ${
                      selected
                        ? "bg-cyan-400 text-[#031015] font-semibold"
                        : "text-slate-300 hover:bg-white/[0.04] hover:text-cyan-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((project, idx) => {
              const meta = SHOWCASE_META[project._id] ||
                SHOWCASE_META[project.slug] || {
                  tag: project.category || "PRODUCTION",
                  video: project.videoUrl || "/videos/debtgraph-brag.mp4",
                  telemetry:
                    project.technologies?.slice(0, 3).join(" -> ") ||
                    "Production",
                  signal: project.metrics?.[0]?.value || "Verified",
                };

              return (
                <motion.article
                  key={project._id || project.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#071116]/95 transition-all hover:border-cyan-400/50 hover:shadow-[0_0_32px_rgba(34,211,238,0.16)]"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                      <video
                        src={meta.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-contain bg-black transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(3,8,10,0.15) 0%, rgba(7,17,22,0.92) 100%)",
                        }}
                      />
                      <div className="absolute top-3 left-3 rounded-md border border-cyan-400/35 bg-[#040a0d]/85 px-2.5 py-1 font-mono-hud text-[10px] tracking-wider text-cyan-300 uppercase">
                        {meta.tag}
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono-hud text-[10px] text-emerald-300">
                        {meta.signal}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2 font-mono-hud text-[10px] tracking-wider text-slate-400 uppercase">
                        <FiTerminal className="h-3 w-3 text-cyan-400" />
                        <span>{meta.telemetry}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Logo-badged tech chips */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {(project.technologies || project.tags || [])
                          .slice(0, 4)
                          .map((tech) => (
                            <Link
                              key={tech}
                              href={`/projects?skill=${encodeURIComponent(tech)}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono-hud text-[10px] text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-cyan-200"
                            >
                              <RealBrandLogo name={tech} size={12} />
                              {tech}
                            </Link>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#050c10] px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-[#031015] transition-transform hover:scale-[1.02]"
                    >
                      <FiZap className="h-3.5 w-3.5" />
                      Inspect Case Study
                    </button>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono-hud text-xs text-slate-300 hover:text-cyan-300"
                    >
                      Full Page <FiExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Part 2: Interactive Real-Logo Technical Arsenal */}
        <div className="rounded-2xl border border-cyan-400/20 bg-[#071116]/90 p-6 sm:p-8 shadow-[0_0_38px_rgba(34,211,238,0.08)]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <FiCpu className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono-hud text-[10px] tracking-[0.2em] text-cyan-400 uppercase">
                  INTERACTIVE BRAND STACK // HOVER OR CLICK TO INSPECT
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Technical &amp; Editing Arsenal
                </h3>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter tool logos"
              className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#040a0e] p-1"
            >
              {ARSENAL_FILTERS.map((f) => {
                const selected = arsenalFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setArsenalFilter(f.id)}
                    className={`rounded-lg px-3 py-1.5 font-mono-hud text-[11px] transition-all ${
                      selected
                        ? "bg-cyan-400 text-[#031015] font-semibold"
                        : "text-slate-300 hover:text-cyan-300"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Inspected Tool Telemetry Banner */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-cyan-400/25 bg-[#040a0e] px-5 py-4">
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border"
                style={{
                  borderColor: `${inspectedMeta.color}55`,
                  background: `${inspectedMeta.color}16`,
                }}
              >
                <RealBrandLogo name={inspectedTool} size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-sm sm:text-base">
                    {inspectedTool}
                  </span>
                  <span
                    className="rounded px-1.5 py-0.5 font-mono-hud text-[10px] uppercase"
                    style={{
                      background: `${inspectedMeta.color}1f`,
                      color: inspectedMeta.color,
                    }}
                  >
                    {inspectedMeta.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  {inspectedMeta.role}
                </p>
              </div>
            </div>

            <Link
              href={`/projects?skill=${encodeURIComponent(inspectedEntry?.skill || inspectedTool)}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 font-mono-hud text-xs text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-500/20"
            >
              Filter Builds by {inspectedTool} <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Interactive Real Logo Tile Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 mb-8">
            {filteredLogos.map((item) => {
              const meta = getToolMeta(item.name);
              const isSelected = inspectedTool === item.name;
              return (
                <motion.button
                  key={item.name}
                  type="button"
                  onMouseEnter={() => setInspectedTool(item.name)}
                  onFocus={() => setInspectedTool(item.name)}
                  onClick={() => setInspectedTool(item.name)}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center transition-all duration-200"
                  style={{
                    background: isSelected ? `${meta.color}14` : "#040a0e",
                    borderColor: isSelected ? `${meta.color}85` : "rgba(255,255,255,0.09)",
                    boxShadow: isSelected ? `0 8px 26px ${meta.color}22` : "none",
                  }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-110"
                    style={{
                      borderColor: `${meta.color}40`,
                      background: `${meta.color}12`,
                    }}
                  >
                    <RealBrandLogo name={item.name} size={22} />
                  </div>
                  <span className="text-xs font-semibold text-white">
                    {item.name}
                  </span>
                  <span className="font-mono-hud text-[9px] text-slate-400 line-clamp-1">
                    {meta.role}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* 4-Column Proficiency Telemetry Breakdown */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 pt-6 border-t border-white/10">
            {(SKILL_PILLARS || []).map((pillar) => (
              <div
                key={pillar.category}
                className="rounded-xl border border-white/10 bg-[#040a0e] p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <FiLayers className="h-4 w-4 text-cyan-400" />
                  <h4 className="font-mono-hud text-xs tracking-wider text-cyan-200 uppercase">
                    {pillar.category}
                  </h4>
                </div>

                <div className="space-y-3 mb-4">
                  {(pillar.skills || []).map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-200 font-medium">
                          {skill.name}
                        </span>
                        <span className="font-mono-hud text-cyan-300 tabular-nums">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {(pillar.tools || []).map((tool) => (
                    <Link
                      key={tool}
                      href={`/projects?skill=${encodeURIComponent(tool)}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/20 bg-cyan-500/[0.06] px-2.5 py-1 font-mono-hud text-[11px] text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
                    >
                      <RealBrandLogo name={tool} size={12} />
                      {tool}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <ProjectCaseStudyModal
          project={selectedProject}
          projects={FALLBACK_PROJECTS}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />
      )}
    </section>
  );
}
