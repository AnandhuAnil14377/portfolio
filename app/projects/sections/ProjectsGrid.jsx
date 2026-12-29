"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiLoader, FiSearch, FiX, FiGrid, FiList } from "react-icons/fi";
import { getProjects } from "@/lib/api";
import { FALLBACK_PROJECTS, PROJECT_CATEGORIES } from "@/data/portfolioData";
import InteractiveProjectCard from "@/components/InteractiveProjectCard";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";
import GitHubReposStrip from "@/components/GitHubReposStrip";

export default function ProjectsGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get("category") || "All";
  const initialSkill = searchParams.get("skill") || "";

  const activeFilter = PROJECT_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : "All";
  const skillFilter = initialSkill;

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured"); // "featured" | "newest" | "alpha"
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  const setActiveFilter = (cat) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") params.delete("category");
    else params.set("category", cat);
    router.replace(`/projects${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  useEffect(() => {
    let active = true;
    getProjects()
      .then((res) => {
        if (active && res.data?.length) setProjects(res.data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    let list = projects;

    if (activeFilter !== "All") {
      list = list.filter((p) => p.category === activeFilter);
    }

    if (skillFilter.trim()) {
      const q = skillFilter.trim().toLowerCase();
      list = list.filter((p) => {
        const hay = [
          ...(p.tags || []),
          ...(p.technologies || []),
          p.category,
          p.title,
          p.description,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((p) => {
        const hay = [
          p.title,
          p.description,
          p.category,
          p.year,
          ...(p.tags || []),
          ...(p.technologies || []),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
    }

    const sorted = [...list];
    if (sortBy === "featured") {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    } else if (sortBy === "alpha") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [projects, activeFilter, skillFilter, searchQuery, sortBy]);

  const clearSkill = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("skill");
    router.replace(`/projects${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: "#03080a" }}
    >
      <div className="site-container">
        {/* Controls Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-5 mb-10"
        >
          {/* Search + Sort + View Mode */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <FiSearch
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, tools, or disciplines..."
                className="w-full pl-11 pr-10 py-3 rounded-xl text-sm text-white placeholder-[#444] outline-none border transition-colors focus:border-[#22d3ee]"
                style={{ background: "#071116", borderColor: "#202020" }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-white"
                >
                  <FiX size={15} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort projects"
                className="px-4 py-2.5 rounded-xl text-xs text-[#ccc] outline-none border"
                style={{ background: "#071116", borderColor: "#202020" }}
              >
                <option value="featured">Sort: Featured First</option>
                <option value="newest">Sort: Newest Year</option>
                <option value="alpha">Sort: A – Z</option>
              </select>

              <div
                className="inline-flex p-1 rounded-xl border"
                style={{ background: "#071116", borderColor: "#202020" }}
              >
                <button
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className="p-2 rounded-lg transition-colors"
                  style={{
                    background: viewMode === "grid" ? "#22d3ee" : "transparent",
                    color: viewMode === "grid" ? "#03080a" : "#666",
                  }}
                >
                  <FiGrid size={14} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className="p-2 rounded-lg transition-colors"
                  style={{
                    background: viewMode === "list" ? "#22d3ee" : "transparent",
                    color: viewMode === "list" ? "#03080a" : "#666",
                  }}
                >
                  <FiList size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_CATEGORIES.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className="relative px-4 py-2 rounded-full text-xs font-medium transition-colors duration-300"
                  style={{
                    color: isActive ? "#03080a" : "#A0A0A0",
                    border: isActive ? "1px solid transparent" : "1px solid rgba(34,211,238,0.2)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-page-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full"
                      style={{ background: "#22d3ee" }}
                    />
                  )}
                  <span className="relative z-10">
                    {f}
                    {f !== "All" && (
                      <span className="ml-1.5 text-[10px] opacity-65">
                        ({projects.filter((p) => p.category === f).length})
                      </span>
                    )}
                  </span>
                </button>
              );
            })}

            {skillFilter && (
              <button
                onClick={clearSkill}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border"
                style={{
                  borderColor: "rgba(56, 189, 248,0.45)",
                  background: "rgba(56, 189, 248,0.12)",
                  color: "#38bdf8",
                }}
              >
                Tool: {skillFilter}
                <FiX size={12} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Count / loading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[#555] text-xs mb-8 flex items-center gap-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {loading ? (
            <>
              <FiLoader size={12} className="animate-spin" style={{ color: "#22d3ee" }} />
              <span style={{ color: "#22d3ee" }}>Syncing works…</span>
            </>
          ) : (
            `Showing ${filtered.length} project${filtered.length !== 1 ? "s" : ""} — click any card for case study`
          )}
        </motion.p>

        {/* Grid / List */}
        {filtered.length > 0 ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${viewMode}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "flex flex-col gap-5"
              }
            >
              {filtered.map((project, i) => (
                <InteractiveProjectCard
                  key={project._id || project.slug || i}
                  project={project}
                  index={i}
                  inView={inView}
                  variant={viewMode}
                  onSelect={setSelectedProject}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="text-center py-20 rounded-3xl border" style={{ borderColor: "#1a1a1a", background: "#0b0b0b" }}>
            <p className="text-white font-semibold mb-2">No matching projects found</p>
            <p className="text-[#666] text-sm mb-6">
              Try clearing your search or selecting a different discipline filter.
            </p>
            <button
              onClick={() => {
                setActiveFilter("All");
                setSearchQuery("");
                clearSkill();
              }}
              className="px-5 py-2.5 rounded-full text-xs font-semibold"
              style={{ background: "#22d3ee", color: "#03080a" }}
            >
              Reset Filters
            </button>
          </div>
        )}

        <GitHubReposStrip />
      </div>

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
    </section>
  );
}
