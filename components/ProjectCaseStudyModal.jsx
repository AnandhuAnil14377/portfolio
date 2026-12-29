"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiX,
  FiExternalLink,
  FiGithub,
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiLayers,
  FiCheckCircle,
  FiZap,
} from "react-icons/fi";
import ProceduralMotionCanvas from "@/components/ProceduralMotionCanvas";

const CATEGORY_PRESET = {
  "AI & Automation": "ui-cards",
  "Growth & MarTech": "pulse-bars",
  "ML & Data": "orbit",
  "Full-Stack SaaS": "grid-scan",
  "Client Websites": "morph",
  Development: "ui-cards",
  "Motion Graphics": "orbit",
  "Video Editing": "wave",
  "Graphic Design": "morph",
  "Content Creation": "pulse-bars",
  Branding: "kinetic",
};

export default function ProjectCaseStudyModal({
  project,
  projects = [],
  onClose,
  onSelectProject,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const color = project.color || "#22d3ee";

  const currentIdx = projects.findIndex(
    (p) => (p.slug || p._id) === (project.slug || project._id)
  );
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < projects.length - 1;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev && onSelectProject) {
        onSelectProject(projects[currentIdx - 1]);
      }
      if (e.key === "ArrowRight" && hasNext && onSelectProject) {
        onSelectProject(projects[currentIdx + 1]);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, hasPrev, hasNext, currentIdx, projects, onSelectProject]);

  const techList =
    project.technologies?.length > 0 ? project.technologies : project.tags || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      style={{ background: "rgba(2,2,2,0.88)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      <motion.div
        key={project.slug || project._id}
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 16 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl rounded-3xl border overflow-hidden my-auto max-h-[90vh] flex flex-col"
        style={{
          background: "#071116",
          borderColor: `${color}35`,
          boxShadow: `0 30px 100px rgba(0,0,0,0.8), 0 0 60px ${color}12`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0"
          style={{ borderColor: "#1b1b1b", background: "#071116" }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="px-3 py-1 rounded-full text-xs font-medium flex-shrink-0"
              style={{
                background: `${color}1a`,
                color,
                border: `1px solid ${color}40`,
              }}
            >
              {project.category}
            </span>
            {project.year && (
              <span className="text-xs font-mono text-[#666]">{project.year}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {projects.length > 1 && onSelectProject && (
              <div className="flex items-center gap-1.5 mr-2">
                <button
                  onClick={() => hasPrev && onSelectProject(projects[currentIdx - 1])}
                  disabled={!hasPrev}
                  aria-label="Previous project"
                  className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors disabled:opacity-30"
                  style={{ borderColor: "#252525", color: "#A0A0A0" }}
                >
                  <FiArrowLeft size={14} />
                </button>
                <button
                  onClick={() => hasNext && onSelectProject(projects[currentIdx + 1])}
                  disabled={!hasNext}
                  aria-label="Next project"
                  className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors disabled:opacity-30"
                  style={{ borderColor: "#252525", color: "#A0A0A0" }}
                >
                  <FiArrowRight size={14} />
                </button>
              </div>
            )}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:text-white"
              style={{ background: "#1b1b1b", color: "#999" }}
            >
              <FiX size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          {/* Hero visual / Video player */}
          <div className="relative h-56 sm:h-80 overflow-hidden bg-black">
            {project.videoUrl ? (
              <video
                src={project.videoUrl}
                controls
                autoPlay
                muted
                loop
                playsInline
                poster={project.thumbnail || undefined}
                className="w-full h-full object-contain bg-black"
              />
            ) : project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <ProceduralMotionCanvas
                preset={CATEGORY_PRESET[project.category] || "orbit"}
                color={color}
                title={project.title}
                active
              />
            )}

            <div
              className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
              style={{
                background: "linear-gradient(to top, #071116 0%, transparent 100%)",
              }}
            />
          </div>

          {/* Main details */}
          <div className="p-6 sm:p-8 -mt-6 relative z-10">
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {project.title}
            </h2>

            <p className="text-[#A0A0A0] text-sm sm:text-base leading-relaxed mb-6">
              {project.longDescription || project.description}
            </p>

            {/* Impact metrics */}
            {project.metrics?.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mb-6">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl p-3.5 border text-center"
                    style={{ background: "#121212", borderColor: "#1f1f1f" }}
                  >
                    <p
                      className="text-lg sm:text-xl font-bold mb-0.5"
                      style={{ color, fontFamily: "var(--font-display)" }}
                    >
                      {m.value}
                    </p>
                    <p className="text-[#666] text-[11px]">{m.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Interactive tabs */}
            {(project.challenge || project.solution || project.results) && (
              <div className="mb-6">
                <div className="flex gap-2 mb-4 border-b pb-3" style={{ borderColor: "#1a1a1a" }}>
                  {[
                    { id: "overview", label: "Case Study" },
                    { id: "stack", label: "Tech & Deliverables" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className="px-4 py-1.5 rounded-full text-xs font-medium transition-all"
                      style={{
                        background: activeTab === tab.id ? color : "#151515",
                        color: activeTab === tab.id ? "#03080a" : "#888",
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === "overview" ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {project.challenge && (
                      <div
                        className="rounded-2xl p-4 border"
                        style={{ background: "#111", borderColor: "#1e1e1e" }}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold mb-2 text-[#38bdf8]">
                          <FiZap size={13} /> Challenge
                        </div>
                        <p className="text-[#888] text-xs leading-relaxed">
                          {project.challenge}
                        </p>
                      </div>
                    )}
                    {project.solution && (
                      <div
                        className="rounded-2xl p-4 border"
                        style={{ background: "#111", borderColor: "#1e1e1e" }}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold mb-2 text-[#22d3ee]">
                          <FiLayers size={13} /> Solution
                        </div>
                        <p className="text-[#888] text-xs leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    )}
                    {project.results && (
                      <div
                        className="rounded-2xl p-4 border"
                        style={{ background: "#111", borderColor: "#1e1e1e" }}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold mb-2 text-white">
                          <FiCheckCircle size={13} style={{ color }} /> Impact
                        </div>
                        <p className="text-[#888] text-xs leading-relaxed">
                          {project.results}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {techList.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full text-xs border"
                        style={{
                          borderColor: `${color}35`,
                          color,
                          background: `${color}0d`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tags fallback if no case study tabs shown */}
            {!(project.challenge || project.solution || project.results) && techList.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs border"
                    style={{
                      borderColor: `${color}30`,
                      color,
                      background: `${color}0a`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Footer actions */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t"
              style={{ borderColor: "#1a1a1a" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-transform hover:scale-105"
                    style={{ background: color, color: "#03080a" }}
                  >
                    Live Preview <FiExternalLink size={13} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                    style={{ borderColor: "#2b2b2b", color: "#fff" }}
                  >
                    Source Code <FiGithub size={13} />
                  </a>
                )}
                {project.slug && (
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                    style={{
                      borderColor: !project.liveUrl ? `${color}60` : "#2b2b2b",
                      color: !project.liveUrl ? color : "#ccc",
                    }}
                  >
                    Full Page View <FiArrowUpRight size={13} />
                  </Link>
                )}
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(project.category || "")}`}
                onClick={onClose}
                className="text-xs font-medium text-[#888] hover:text-[#22d3ee] transition-colors"
              >
                Want something similar? Let&apos;s talk →
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
