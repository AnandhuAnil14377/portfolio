"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  FiPlay,
  FiX,
  FiArrowRight,
  FiFilm,
  FiZap,
  FiArrowLeft,
} from "react-icons/fi";
import { getReels } from "@/lib/api";
import { FALLBACK_MOTION, FALLBACK_REELS } from "@/data/portfolioData";
import ProceduralMotionCanvas from "@/components/ProceduralMotionCanvas";

function TheaterModal({ item, items, onClose, onSelect }) {
  const color = item.color || "#22d3ee";
  const currentIdx = items.findIndex((x) => (x._id || x.title) === (item._id || item.title));
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < items.length - 1;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onSelect(items[currentIdx - 1]);
      if (e.key === "ArrowRight" && hasNext) onSelect(items[currentIdx + 1]);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, hasPrev, hasNext, currentIdx, items, onSelect]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4 sm:p-6"
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        key={item._id || item.title}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-3xl rounded-3xl overflow-hidden border"
        style={{ background: "#101010", borderColor: `${color}40` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative" style={{ aspectRatio: "16/9", background: "#070707" }}>
          {item.videoUrl ? (
            <video
              src={item.videoUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <ProceduralMotionCanvas
              preset={item.motionPreset || "orbit"}
              color={color}
              title={item.title}
              active
            />
          )}

          <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
            {hasPrev && (
              <button
                onClick={() => onSelect(items[currentIdx - 1])}
                aria-label="Previous item"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-black/70 text-white hover:text-[#22d3ee]"
              >
                <FiArrowLeft size={16} />
              </button>
            )}
            {hasNext && (
              <button
                onClick={() => onSelect(items[currentIdx + 1])}
                aria-label="Next item"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-black/70 text-white hover:text-[#22d3ee]"
              >
                <FiArrowRight size={16} />
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close preview"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-black/70 text-white hover:text-[#38bdf8]"
            >
              <FiX size={16} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color, fontFamily: "var(--font-display)" }}
            >
              {item.type || item.category}
              {item.duration ? ` · ${item.duration}` : ""}
              {item.views ? ` · ${item.views} views` : ""}
            </span>
          </div>
          <h3
            className="text-white text-xl font-bold mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.title}
          </h3>
          <p className="text-[#999] text-sm leading-relaxed mb-4">{item.description}</p>
          <div className="flex flex-wrap gap-2">
            {(item.tags || []).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs border"
                style={{ borderColor: `${color}30`, color, background: `${color}0c` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ShowreelShowcaseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [mode, setMode] = useState("reels"); // "reels" | "motion"
  const [reels, setReels] = useState(FALLBACK_REELS);
  const [motionItems, setMotionItems] = useState(FALLBACK_MOTION);
  const [hoveredId, setHoveredId] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    getReels()
      .then((res) => {
        if (!active || !res.data?.length) return;
        const motionFromDb = res.data.filter((r) => r.category === "Motion");
        const videoFromDb = res.data.filter((r) => r.category !== "Motion");
        if (videoFromDb.length) setReels(videoFromDb);
        if (motionFromDb.length) setMotionItems(motionFromDb);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const currentItems =
    mode === "reels" ? reels.slice(0, 4) : motionItems.slice(0, 4);

  return (
    <section
      id="showreel"
      ref={ref}
      className="relative z-10 section-padding overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.2)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px] pointer-events-none"
        style={{
          background:
            mode === "reels"
              ? "radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248,0.06), transparent 70%)"
              : "radial-gradient(ellipse at 50% 50%, rgba(34, 211, 238,0.06), transparent 70%)",
        }}
      />

      <div className="site-container relative z-10">
        {/* Header + Interactive Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <p
              className="text-[#22d3ee] text-[13px] tracking-[0.22em] uppercase font-mono-hud mb-3"
            >
              [motion_&_film_studies]
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Reels &amp;{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #38bdf8, #22d3ee)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Motion Lab
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex p-1 rounded-full border"
              style={{ background: "#0e0e0e", borderColor: "#222" }}
            >
              {[
                { id: "reels", label: "Video Reels", icon: FiFilm, accent: "#38bdf8" },
                { id: "motion", label: "Motion Graphics", icon: FiZap, accent: "#22d3ee" },
              ].map((tab) => {
                const active = mode === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setMode(tab.id)}
                    className="relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                    style={{ color: active ? "#03080a" : "#999" }}
                  >
                    {active && (
                      <motion.span
                        layoutId="showreel-tab-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full"
                        style={{ background: tab.accent }}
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

            <Link
              href={mode === "reels" ? "/reels" : "/motion"}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium border text-[#A0A0A0] hover:text-[#22d3ee] hover:border-[#22d3ee] transition-colors"
              style={{ borderColor: "#242424" }}
            >
              View All <FiArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Interactive Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={
              mode === "reels"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            }
          >
            {currentItems.map((item, i) => {
              const id = item._id || item.title;
              const color = item.color || (mode === "reels" ? "#38bdf8" : "#22d3ee");
              const isHover = hoveredId === id;

              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  onMouseEnter={() => setHoveredId(id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelected(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(item);
                    }
                  }}
                  className="group relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300"
                  style={{
                    background: "#0f0f0f",
                    borderColor: isHover ? `${color}55` : "#202020",
                    transform: isHover ? "translateY(-4px)" : "translateY(0)",
                    boxShadow: isHover ? `0 20px 55px ${color}16` : "none",
                  }}
                >
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: mode === "reels" ? "4/5" : "16/10" }}
                  >
                    {item.videoUrl ? (
                      <video
                        src={item.videoUrl}
                        poster={item.thumbnailUrl || undefined}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    ) : item.thumbnailUrl ? (
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <ProceduralMotionCanvas
                        preset={item.motionPreset || "orbit"}
                        color={color}
                        title={item.title}
                        active={isHover}
                        compact
                      />
                    )}

                    {/* Top badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md"
                        style={{
                          background: `${color}22`,
                          color,
                          border: `1px solid ${color}45`,
                        }}
                      >
                        {item.type || item.category}
                      </span>
                      {item.duration && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-black/70 text-[#bbb]">
                          {item.duration}
                        </span>
                      )}
                    </div>

                    {/* Hover play pill */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/35">
                      <span
                        className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
                        style={{ background: color, color: "#03080a" }}
                      >
                        <FiPlay size={17} />
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm mb-1 group-hover:text-[#22d3ee] transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="text-[#777] text-xs line-clamp-2 mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#555]">
                        {(item.tags || []).slice(0, 2).join(" · ")}
                      </span>
                      {item.views && (
                        <span className="font-mono" style={{ color }}>
                          {item.views}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && (
          <TheaterModal
            item={selected}
            items={mode === "reels" ? reels : motionItems}
            onClose={() => setSelected(null)}
            onSelect={setSelected}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
