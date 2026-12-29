"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiFilm, FiLayers, FiGithub } from "react-icons/fi";
import { getProjects } from "@/lib/api";
import {
  FALLBACK_PROJECTS,
  PROJECT_CATEGORIES,
  GITHUB_REPOS_URL,
} from "@/data/portfolioData";
import InteractiveProjectCard from "@/components/InteractiveProjectCard";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";
import GitHubReposStrip from "@/components/GitHubReposStrip";
import TechSpotlightBackdrop from "@/components/TechSpotlightBackdrop";

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let active = true;
    getProjects()
      .then((res) => {
        if (active && res.data?.length) setProjects(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    activeFilter === "All"
      ? projects.slice(0, 6)
      : projects.filter((p) => p.category === activeFilter).slice(0, 6);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative z-10"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.2)" }}
    >
      <TechSpotlightBackdrop className="section-padding">
      {/* Top border line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(34,211,238,0.2))",
        }}
      />

      <div className="site-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="text-[#22d3ee] text-[13px] tracking-[0.22em] uppercase font-mono-hud mb-4"
          >
            [selected_works]
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Selected{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Projects
            </span>
          </h2>
          <p className="text-[#888] text-sm max-w-xl mx-auto mb-6">
            Click any card to explore the interactive case study, metrics, and deliverables.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-[#A0A0A0] hover:text-[#22d3ee] text-sm transition-colors duration-300"
            >
              <FiLayers size={14} />
              View All {projects.length} Works
              <FiArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              href="/reels"
              className="group inline-flex items-center gap-2 text-[#A0A0A0] hover:text-[#38bdf8] text-sm transition-colors duration-300"
            >
              <FiFilm size={14} />
              Explore Video Reels
              <FiArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <a
              href={GITHUB_REPOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[#A0A0A0] hover:text-[#22d3ee] text-sm transition-colors duration-300"
            >
              <FiGithub size={14} />
              All GitHub Tech Repos
              <FiArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
          </div>
        </motion.div>

        {/* Animated Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-2.5 mb-12 overflow-x-auto pb-1 flex-wrap justify-center"
          style={{ scrollbarWidth: "none" }}
        >
          {PROJECT_CATEGORIES.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((p) => p.category === filter).length;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="relative px-4 py-2 rounded-full text-xs font-medium transition-colors duration-300 flex-shrink-0"
                style={{
                  color: isActive ? "#03080a" : "#A0A0A0",
                  border: isActive ? "1px solid transparent" : "1px solid rgba(34,211,238,0.2)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: "#22d3ee" }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {filter}
                  <span className="text-[10px] opacity-65">({count})</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, i) => (
            <InteractiveProjectCard
              key={project._id || project.slug || i}
              project={project}
              index={i}
              inView={inView}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {/* Live GitHub Repositories Strip */}
        <GitHubReposStrip compact />

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <Link
            href={
              activeFilter === "All"
                ? "/projects"
                : `/projects?category=${encodeURIComponent(activeFilter)}`
            }
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold border transition-all duration-300 hover:bg-[#22d3ee] hover:text-[#03080a] hover:border-[#22d3ee]"
            style={{ borderColor: "#262626", color: "#fff" }}
          >
            Open Full Showcase Archive
            <FiArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectCaseStudyModal
            project={selectedProject}
            projects={filtered}
            onClose={() => setSelectedProject(null)}
            onSelectProject={setSelectedProject}
          />
        )}
      </AnimatePresence>
      </TechSpotlightBackdrop>
    </section>
  );
}
