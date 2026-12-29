"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiArrowUpRight, FiPlay } from "react-icons/fi";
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

export default function InteractiveProjectCard({
  project,
  index = 0,
  inView = true,
  onSelect,
  variant = "grid", // "grid" | "list"
}) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const color = project.color || "#22d3ee";
  const displayIndex = String(index + 1).padStart(2, "0");

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -4.5;
    const ry = ((px - 50) / 50) * 4.5;
    setSpotlight({ x: px, y: py, active: true });
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  const isList = variant === "list";

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.4) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(project);
        }
      }}
      className={`group relative rounded-2xl border overflow-hidden cursor-pointer transition-colors duration-300 ${
        isList ? "flex flex-col md:flex-row" : "flex flex-col"
      }`}
      style={{
        background: "#0f0f0f",
        borderColor: spotlight.active ? `${color}55` : "#202020",
        boxShadow: spotlight.active ? `0 22px 60px ${color}14` : "none",
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
          spotlight.active ? "-4px" : "0px"
        })`,
        transition:
          "transform 0.22s ease-out, border-color 0.25s ease, box-shadow 0.3s ease",
      }}
    >
      {/* Dynamic cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, ${color}14, transparent 60%)`,
        }}
      />

      {/* Preview video / thumbnail / procedural canvas */}
      <div
        className={`relative overflow-hidden flex-shrink-0 ${
          isList ? "h-52 md:h-auto md:w-72" : "h-48"
        }`}
        style={{ background: "#050a0d" }}
      >
        {project.videoUrl ? (
          <video
            src={project.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-contain bg-black transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ProceduralMotionCanvas
            preset={CATEGORY_PRESET[project.category] || "orbit"}
            color={color}
            title={project.title}
            active={spotlight.active}
            compact
          />
        )}

        {/* Watermark number */}
        <span
          className="absolute bottom-2 right-3 text-4xl font-bold opacity-10 pointer-events-none select-none"
          style={{ fontFamily: "var(--font-display)", color }}
        >
          {displayIndex}
        </span>

        {/* Category + Year pills */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
          <span
            className="px-3 py-1 rounded-full text-[11px] font-medium backdrop-blur-md"
            style={{
              background: `${color}1f`,
              color,
              border: `1px solid ${color}45`,
            }}
          >
            {project.category}
          </span>
          {project.year && (
            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-mono backdrop-blur-md"
              style={{ background: "rgba(5,5,5,0.7)", color: "#888", border: "1px solid #222" }}
            >
              {project.year}
            </span>
          )}
        </div>

        {/* Interactive hover action overlay */}
        <div
          className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
          style={{ background: "rgba(5,5,5,0.68)", backdropFilter: "blur(4px)" }}
        >
          <span
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-transform duration-200 group-hover:scale-100 scale-95"
            style={{ background: color, color: "#03080a" }}
          >
            {project.videoUrl ? <FiPlay size={12} /> : <FiArrowUpRight size={13} />}
            Case Study
          </span>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open live site for ${project.title}`}
              className="w-9 h-9 rounded-full border flex items-center justify-center text-white hover:text-[#22d3ee] hover:border-[#22d3ee] transition-colors"
              style={{ borderColor: "#444", background: "rgba(10,10,10,0.8)" }}
            >
              <FiExternalLink size={14} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open GitHub repository for ${project.title}`}
              className="w-9 h-9 rounded-full border flex items-center justify-center text-white hover:text-[#22d3ee] hover:border-[#22d3ee] transition-colors"
              style={{ borderColor: "#444", background: "rgba(10,10,10,0.8)" }}
            >
              <FiGithub size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between relative z-10">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-white font-semibold text-base md:text-lg leading-snug group-hover:text-[#22d3ee] transition-colors duration-300">
              {project.title}
            </h3>
            <FiArrowUpRight
              size={16}
              className="flex-shrink-0 mt-1 text-[#444] group-hover:text-[#22d3ee] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
            />
          </div>
          <p className="text-[#888888] text-sm leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Metrics preview if available + Tags */}
        <div className="space-y-3">
          {project.metrics?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-3 border-t" style={{ borderColor: "#1a1a1a" }}>
              {project.metrics.slice(0, 2).map((m) => (
                <div
                  key={m.label}
                  className="px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1.5"
                  style={{ background: "#141414", border: "1px solid #1f1f1f" }}
                >
                  <span className="font-bold" style={{ color, fontFamily: "var(--font-display)" }}>
                    {m.value}
                  </span>
                  <span className="text-[#666]">{m.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(project.tags || []).slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-[11px]"
                  style={{ background: "#171717", color: "#777777" }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-mono-hud text-[#22d3ee] hover:bg-[#22d3ee]/10 transition-colors"
                style={{ borderColor: "rgba(34,211,238,0.3)" }}
              >
                <FiGithub size={11} />
                Repo
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom accent bar */}
      <div
        className="h-[2px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </motion.article>
  );
}
