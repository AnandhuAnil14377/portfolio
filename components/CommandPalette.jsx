"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiFolder,
  FiFilm,
  FiZap,
  FiCompass,
  FiArrowRight,
  FiX,
} from "react-icons/fi";
import { getProjects } from "@/lib/api";
import { FALLBACK_PROJECTS, FALLBACK_REELS, FALLBACK_MOTION } from "@/data/portfolioData";

const PAGES = [
  { id: "page-home", title: "Home", subtitle: "Landing & Hero Showcase", href: "/", group: "Pages", color: "#22d3ee" },
  { id: "page-projects", title: "All Projects", subtitle: "Filterable archive & case studies", href: "/projects", group: "Pages", color: "#22d3ee" },
  { id: "page-motion", title: "Motion Lab", subtitle: "Logo animations, UI motion & Lottie", href: "/motion", group: "Pages", color: "#22d3ee" },
  { id: "page-reels", title: "Video Reels", subtitle: "Cinematic cuts, travel & brand films", href: "/reels", group: "Pages", color: "#38bdf8" },
  { id: "page-services", title: "Services & Process", subtitle: "Capabilities, deliverables & workflow", href: "/services", group: "Pages", color: "#22d3ee" },
  { id: "page-about", title: "About Anandhu", subtitle: "Story, timeline, tools & milestones", href: "/about", group: "Pages", color: "#38bdf8" },
  { id: "page-contact", title: "Start a Project", subtitle: "Contact form & inquiry", href: "/contact", group: "Pages", color: "#22d3ee" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const inputRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    getProjects()
      .then((res) => {
        if (res.data?.length) setProjects(res.data);
      })
      .catch(() => {});
    return () => clearTimeout(t);
  }, [open]);

  const items = useMemo(() => {
    const projectItems = projects.map((p) => ({
      id: `proj-${p.slug || p._id}`,
      title: p.title,
      subtitle: `${p.category} · ${p.year || "Work"}`,
      href: p.slug ? `/projects/${p.slug}` : "/projects",
      group: "Projects",
      color: p.color || "#22d3ee",
      keywords: [p.title, p.category, p.description, ...(p.tags || [])].join(" ").toLowerCase(),
    }));

    const motionItems = FALLBACK_MOTION.map((m) => ({
      id: `motion-${m._id}`,
      title: m.title,
      subtitle: `${m.type} · ${m.duration}`,
      href: "/motion",
      group: "Motion",
      color: m.color || "#22d3ee",
      keywords: [m.title, m.type, m.description, ...(m.tags || [])].join(" ").toLowerCase(),
    }));

    const reelItems = FALLBACK_REELS.map((r) => ({
      id: `reel-${r._id}`,
      title: r.title,
      subtitle: `${r.category} · ${r.duration}`,
      href: "/reels",
      group: "Reels",
      color: r.color || "#38bdf8",
      keywords: [r.title, r.category, r.description, ...(r.tags || [])].join(" ").toLowerCase(),
    }));

    const all = [
      ...PAGES.map((p) => ({ ...p, keywords: `${p.title} ${p.subtitle}`.toLowerCase() })),
      ...projectItems,
      ...motionItems,
      ...reelItems,
    ];

    if (!query.trim()) return all.slice(0, 12);
    const q = query.trim().toLowerCase();
    return all.filter((item) => item.keywords.includes(q)).slice(0, 12);
  }, [projects, query]);

  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));

  const handleSelect = (item) => {
    setOpen(false);
    setQuery("");
    router.push(item.href);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === "Enter" && items[safeIndex]) {
      e.preventDefault();
      handleSelect(items[safeIndex]);
    }
  };

  const getIcon = (group) => {
    if (group === "Projects") return FiFolder;
    if (group === "Reels") return FiFilm;
    if (group === "Motion") return FiZap;
    return FiCompass;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-start justify-center pt-[12vh] px-4"
          style={{ background: "rgba(0,0,0,0.82)", backdropFilter: "blur(8px)" }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-xl rounded-2xl border overflow-hidden shadow-2xl"
            style={{ background: "#071116", borderColor: "#262626" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: "#1b1b1b" }}>
              <FiSearch size={16} className="text-[#22d3ee] flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search projects, reels, motion, or pages..."
                className="flex-1 bg-transparent text-sm text-white placeholder-[#555] outline-none"
              />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="text-[#666] hover:text-white p-1"
              >
                <FiX size={15} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[54vh] overflow-y-auto p-2">
              {items.length === 0 ? (
                <p className="text-center text-[#555] text-sm py-10">
                  No works or pages matching &ldquo;{query}&rdquo;
                </p>
              ) : (
                items.map((item, idx) => {
                  const Icon = getIcon(item.group);
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors"
                      style={{
                        background: active ? "rgba(34, 211, 238,0.08)" : "transparent",
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${item.color}18`,
                          color: item.color,
                        }}
                      >
                        <Icon size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">
                          {item.title}
                        </p>
                        <p className="text-[#666] text-xs truncate">{item.subtitle}</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#181818] text-[#777] flex-shrink-0">
                        {item.group}
                      </span>
                      {active && <FiArrowRight size={13} className="text-[#22d3ee] flex-shrink-0" />}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div
              className="flex items-center justify-between px-4 py-2.5 border-t text-[11px] text-[#555]"
              style={{ borderColor: "#1b1b1b", background: "#090909" }}
            >
              <span>Navigate with ↑ ↓ · Enter to open</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
