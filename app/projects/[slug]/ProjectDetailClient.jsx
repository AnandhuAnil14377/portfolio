"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiZap,
  FiCheckCircle,
} from "react-icons/fi";
import { getProjectBySlug, getProjects } from "@/lib/api";
import { FALLBACK_PROJECTS } from "@/data/portfolioData";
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

export default function ProjectDetailClient({ slug }) {
  const fallbackMatch =
    FALLBACK_PROJECTS.find((p) => p.slug === slug) || FALLBACK_PROJECTS[0];

  const [project, setProject] = useState(fallbackMatch);
  const [allProjects, setAllProjects] = useState(FALLBACK_PROJECTS);
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    let active = true;
    getProjectBySlug(slug)
      .then((res) => {
        if (active && res.data) {
          setProject(res.data);
          setNotFoundState(false);
        }
      })
      .catch(() => {
        const local = FALLBACK_PROJECTS.find((p) => p.slug === slug);
        if (active) {
          if (local) {
            setProject(local);
            setNotFoundState(false);
          } else {
            setNotFoundState(true);
          }
        }
      });

    getProjects()
      .then((res) => {
        if (active && res.data?.length) setAllProjects(res.data);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [slug]);

  if (notFoundState) {
    return (
      <section className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
        <p
          className="text-[#38bdf8] text-xs uppercase tracking-[0.3em] mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          404
        </p>
        <h1
          className="text-3xl md:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Project Not Found
        </h1>
        <p className="text-[#888] text-sm mb-8 max-w-md">
          This project may have been moved or unpublished. Explore the full work archive instead.
        </p>
        <Link
          href="/projects"
          className="px-6 py-3 rounded-full text-sm font-semibold"
          style={{ background: "#22d3ee", color: "#03080a" }}
        >
          Browse All Projects
        </Link>
      </section>
    );
  }

  const color = project.color || "#22d3ee";
  const techList =
    project.technologies?.length > 0 ? project.technologies : project.tags || [];

  const idx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = idx > 0 ? allProjects[idx - 1] : null;
  const nextProject =
    idx >= 0 && idx < allProjects.length - 1 ? allProjects[idx + 1] : null;

  return (
    <article className="pt-28 pb-24" style={{ background: "#03080a" }}>
      <div className="site-container">
        {/* Back link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs text-[#888] hover:text-[#22d3ee] transition-colors mb-8"
        >
          <FiArrowLeft size={14} /> Back to All Projects
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className="px-3.5 py-1 rounded-full text-xs font-medium"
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

          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h1>

          <p className="text-[#A0A0A0] text-base md:text-lg max-w-3xl leading-relaxed mb-6">
            {project.longDescription || project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold transition-transform hover:scale-105"
                style={{ background: color, color: "#03080a" }}
              >
                Visit Live Site <FiExternalLink size={14} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                style={{ borderColor: "rgba(34,211,238,0.2)", color: "#fff" }}
              >
                View Source <FiGithub size={14} />
              </a>
            )}
            <Link
              href={`/contact?service=${encodeURIComponent(project.category || "")}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
              style={{ borderColor: "#222", color: "#A0A0A0" }}
            >
              Start a Similar Project <FiArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Media Theater */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden border mb-12"
          style={{
            borderColor: `${color}30`,
            height: "clamp(260px, 46vw, 480px)",
            background: "#071116",
          }}
        >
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
        </motion.div>

        {/* Metrics */}
        {project.metrics?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl p-6 border text-center"
                style={{ background: "#0e0e0e", borderColor: "#1d1d1d" }}
              >
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ color, fontFamily: "var(--font-display)" }}
                >
                  {m.value}
                </p>
                <p className="text-[#777] text-xs uppercase tracking-wider">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Challenge / Solution / Results */}
        {(project.challenge || project.solution || project.results) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {project.challenge && (
              <div
                className="rounded-2xl p-6 border"
                style={{ background: "#0e0e0e", borderColor: "#1d1d1d" }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-3 text-[#38bdf8]">
                  <FiZap size={14} /> The Challenge
                </div>
                <p className="text-[#999] text-sm leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            )}
            {project.solution && (
              <div
                className="rounded-2xl p-6 border"
                style={{ background: "#0e0e0e", borderColor: "#1d1d1d" }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-3 text-[#22d3ee]">
                  <FiLayers size={14} /> The Solution
                </div>
                <p className="text-[#999] text-sm leading-relaxed">
                  {project.solution}
                </p>
              </div>
            )}
            {project.results && (
              <div
                className="rounded-2xl p-6 border"
                style={{ background: "#0e0e0e", borderColor: "#1d1d1d" }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-3 text-white">
                  <FiCheckCircle size={14} style={{ color }} /> The Impact
                </div>
                <p className="text-[#999] text-sm leading-relaxed">
                  {project.results}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tech stack */}
        {techList.length > 0 && (
          <div
            className="rounded-2xl p-6 border mb-14"
            style={{ background: "#0e0e0e", borderColor: "#1d1d1d" }}
          >
            <p
              className="text-xs uppercase tracking-[0.2em] text-[#666] mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tools & Technologies Used
            </p>
            <div className="flex flex-wrap gap-2.5">
              {techList.map((tech) => (
                <Link
                  key={tech}
                  href={`/projects?skill=${encodeURIComponent(tech)}`}
                  className="px-3.5 py-1.5 rounded-full text-xs border transition-colors hover:border-[#22d3ee]"
                  style={{
                    borderColor: `${color}30`,
                    color,
                    background: `${color}0a`,
                  }}
                >
                  {tech}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Next / Prev navigation */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t"
          style={{ borderColor: "#1a1a1a" }}
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-2xl p-5 border transition-colors hover:border-[#22d3ee]/50"
              style={{ background: "#0c0c0c", borderColor: "#1c1c1c" }}
            >
              <span className="text-[11px] text-[#666] flex items-center gap-1.5 mb-1">
                <FiArrowLeft size={12} /> Previous Project
              </span>
              <p className="text-white font-semibold group-hover:text-[#22d3ee] transition-colors">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-2xl p-5 border text-right transition-colors hover:border-[#22d3ee]/50"
              style={{ background: "#0c0c0c", borderColor: "#1c1c1c" }}
            >
              <span className="text-[11px] text-[#666] inline-flex items-center gap-1.5 mb-1">
                Next Project <FiArrowRight size={12} />
              </span>
              <p className="text-white font-semibold group-hover:text-[#22d3ee] transition-colors">
                {nextProject.title}
              </p>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
