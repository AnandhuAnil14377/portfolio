"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiChevronDown,
  FiChevronUp,
  FiTerminal,
  FiCheckCircle,
  FiArrowUpRight,
} from "react-icons/fi";
import {
  EXPERIENCE_ITEMS,
  EDUCATION_ITEMS,
  ACHIEVEMENTS_LIST,
} from "@/data/portfolioData";

const FILTERS = [
  { id: "all", label: "All Records" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "milestone", label: "Milestones" },
];

export default function AboutTimeline() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedId, setExpandedId] = useState("exp-0");

  const ledgerRows = useMemo(() => {
    const toList = (val) =>
      Array.isArray(val) ? val : val ? [String(val)] : [];

    const expRows = (EXPERIENCE_ITEMS || []).map((item, idx) => {
      const details = toList(item.highlights);
      return {
        id: `exp-${idx}`,
        type: "experience",
        typeLabel: "EXP",
        timecode: `0${idx + 1}:EXP:00`,
        role: item.role,
        org: item.company,
        period: item.period,
        metric:
          details[0]?.length > 48
            ? `${details[0].slice(0, 48)}...`
            : details[0] || "Production Execution",
        status: idx === 0 ? "Active / Recent" : "Verified",
        statusActive: idx === 0,
        color: item.color || "#22d3ee",
        details,
        tags: toList(item.tags),
        bars: [42, 78, 56, 92, 65, 84],
      };
    });

    const eduRows = (EDUCATION_ITEMS || []).map((item, idx) => ({
      id: `edu-${idx}`,
      type: "education",
      typeLabel: "EDU",
      timecode: `0${idx + 1}:EDU:00`,
      role: item.degree,
      org: item.institution,
      period: item.period,
      metric: item.score || "Honors Track",
      status: idx === 0 ? "In Progress" : "Completed",
      statusActive: idx === 0,
      color: item.color || "#38bdf8",
      details: toList(item.notes),
      tags: ["Computer Science", "Python", "Systems"],
      bars: [60, 74, 88, 72, 95, 81],
    }));

    const achRows = (ACHIEVEMENTS_LIST || []).map((item, idx) => ({
      id: `ach-${idx}`,
      type: "milestone",
      typeLabel: "MILESTONE",
      timecode: `0${idx + 1}:LOG:00`,
      role: item.title,
      org: item.subtitle,
      period: item.subtitle,
      metric:
        (item.description?.slice(0, 52) || "") +
        (item.description?.length > 52 ? "..." : ""),
      status: "Certified",
      statusActive: idx === 0,
      color: item.color || "#06b6d4",
      details: toList(item.description),
      tags: ["Leadership", "Engineering"],
      bars: [55, 85, 68, 90, 76, 94],
    }));

    return [...expRows, ...eduRows, ...achRows];
  }, []);

  const filteredRows = useMemo(() => {
    if (activeFilter === "all") return ledgerRows;
    return ledgerRows.filter((row) => row.type === activeFilter);
  }, [activeFilter, ledgerRows]);

  const toggleRow = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderIcon = (type) => {
    if (type === "experience") return <FiBriefcase className="h-3.5 w-3.5 text-cyan-400" />;
    if (type === "education") return <FiBookOpen className="h-3.5 w-3.5 text-sky-400" />;
    return <FiAward className="h-3.5 w-3.5 text-teal-400" />;
  };

  return (
    <section
      id="timeline"
      className="section-padding border-b border-cyan-500/15 bg-[#04090c]"
    >
      <div className="site-container">
        {/* Section Header + Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono-hud text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              03 // TABULAR TIMECODE METADATA
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Experience, Education &amp; <span className="gradient-text">Milestones</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Select any record row to expand verified resume deliverables and stack telemetry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter career ledger"
            className="flex flex-wrap gap-2 rounded-xl border border-cyan-400/20 bg-[#071116] p-1.5"
          >
            {FILTERS.map((f) => {
              const count =
                f.id === "all"
                  ? ledgerRows.length
                  : ledgerRows.filter((r) => r.type === f.id).length;
              const selected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveFilter(f.id);
                    const first =
                      f.id === "all"
                        ? ledgerRows[0]
                        : ledgerRows.find((r) => r.type === f.id);
                    if (first) setExpandedId(first.id);
                  }}
                  className={`rounded-lg px-3 py-1.5 font-mono-hud text-xs transition-all ${
                    selected
                      ? "bg-cyan-400 text-[#031015] font-semibold"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-cyan-300"
                  }`}
                >
                  {f.label} <span className="opacity-70">[{count}]</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tabular Metadata HUD Container */}
        <div className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#071116]/95 shadow-[0_0_38px_rgba(34,211,238,0.08)]">
          {/* Table Header Bar */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-4 border-b border-cyan-400/15 bg-[#050d11] px-6 py-3.5 font-mono-hud text-[11px] tracking-[0.16em] text-cyan-300 uppercase">
            <div className="col-span-4">Task / Role</div>
            <div className="col-span-2">Period</div>
            <div className="col-span-3">Impact / Metric</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Signal</div>
          </div>

          {/* Ledger Rows */}
          <div className="divide-y divide-white/10">
            {filteredRows.map((row) => {
              const isOpen = expandedId === row.id;
              return (
                <div key={row.id} className="transition-colors hover:bg-cyan-500/[0.03]">
                  <button
                    type="button"
                    onClick={() => toggleRow(row.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-4 items-start lg:items-center"
                  >
                    {/* Role & Org */}
                    <div className="sm:col-span-2 lg:col-span-4 flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-[#040a0d]">
                        {renderIcon(row.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono-hud text-[10px] tracking-wider text-cyan-400">
                            {row.timecode}
                          </span>
                          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono-hud text-[9px] text-slate-300 uppercase">
                            {row.typeLabel}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                          {row.role}
                        </div>
                        <div className="text-xs text-slate-400">{row.org}</div>
                      </div>
                    </div>

                    {/* Period */}
                    <div className="lg:col-span-2 font-mono-hud text-xs text-slate-300">
                      {row.period}
                    </div>

                    {/* Metric */}
                    <div className="lg:col-span-3 text-xs sm:text-sm text-cyan-200/90">
                      {row.metric}
                    </div>

                    {/* Status */}
                    <div className="lg:col-span-2 flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          row.statusActive
                            ? "bg-emerald-400 animate-pulse"
                            : "bg-cyan-400"
                        }`}
                      />
                      <span className="font-mono-hud text-xs text-slate-200">
                        {row.status}
                      </span>
                    </div>

                    {/* Mini Signal Bars + Chevron */}
                    <div className="sm:col-span-2 lg:col-span-1 flex items-center justify-between lg:justify-end gap-3">
                      <div className="flex h-4 items-end gap-[2px]" aria-hidden="true">
                        {row.bars.map((h, i) => (
                          <span
                            key={i}
                            className="w-[3px] rounded-full bg-cyan-400/75"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                      {isOpen ? (
                        <FiChevronUp className="h-4 w-4 text-cyan-400" />
                      ) : (
                        <FiChevronDown className="h-4 w-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Inline Telemetry Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden border-t border-cyan-400/15 bg-[#040a0e]"
                      >
                        <div className="px-6 py-5 space-y-4">
                          <div className="flex items-center gap-2 font-mono-hud text-[11px] tracking-wider text-cyan-400 uppercase">
                            <FiTerminal className="h-3.5 w-3.5" />
                            <span>Verified Execution Log // {row.org}</span>
                          </div>

                          <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                            {row.details.map((detail, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#071116] p-3 text-sm text-slate-200"
                              >
                                <FiCheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-400" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          {row.tags?.length > 0 && (
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                              <div className="flex flex-wrap gap-2">
                                {row.tags.map((tag) => (
                                  <Link
                                    key={tag}
                                    href={`/projects?skill=${encodeURIComponent(tag)}`}
                                    className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono-hud text-[11px] text-cyan-200 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20"
                                  >
                                    #{tag}
                                  </Link>
                                ))}
                              </div>

                              <Link
                                href="/projects"
                                className="inline-flex items-center gap-1 font-mono-hud text-xs text-cyan-300 hover:text-cyan-200"
                              >
                                Related Builds <FiArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
