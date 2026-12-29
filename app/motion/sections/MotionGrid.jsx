"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiPlay, FiX, FiLoader, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { getReels } from "@/lib/api";
import { FALLBACK_MOTION } from "@/data/portfolioData";
import ProceduralMotionCanvas from "@/components/ProceduralMotionCanvas";

const TYPES = ["All", "Brag Reel", "Logo Animation", "AI Workflow", "Typography", "Automation", "UI Motion", "Data Motion"];

function MotionCard({ item, index, inView, onExpand }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef(null);
  const color = item.color || "#22d3ee";

  const onEnter = () => {
    setHovered(true);
    if (videoRef.current && item.videoUrl) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };
  const onLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500"
      style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
      onMouseEnter={(e) => {
        onEnter();
        e.currentTarget.style.borderColor = color + "50";
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = `0 20px 60px ${color}15`;
      }}
      onMouseLeave={(e) => {
        onLeave();
        e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
      onClick={() => onExpand(item)}
    >
      {/* Preview area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        {item.videoUrl ? (
          <video
            ref={videoRef}
            src={item.videoUrl}
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
            className="w-full h-full object-contain bg-black transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <ProceduralMotionCanvas
            preset={item.motionPreset || "orbit"}
            color={color}
            title={item.title}
            active={hovered}
            compact
          />
        )}

        {/* Hover play button */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center bg-black/25"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                style={{ background: color, color: "#03080a" }}
              >
                <FiPlay size={18} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span
            className="px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md"
            style={{ background: color + "22", color, border: `1px solid ${color}40` }}
          >
            {item.type || item.category}
          </span>
        </div>

        {item.duration && (
          <span
            className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[11px] font-mono bg-black/65 text-[#aaa]"
          >
            {item.duration}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className="text-white font-semibold mb-1.5 group-hover:text-[#22d3ee] transition-colors duration-300"
          style={{ fontSize: "0.95rem" }}
        >
          {item.title}
        </h3>
        <p className="text-[#777777] text-xs leading-relaxed mb-3">{item.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {(item.tags || []).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-[11px]"
              style={{ background: "#1a1a1a", color: "#666" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        className="h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
      />
    </motion.div>
  );
}

function MotionModal({ item, items, onClose, onSelect }) {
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

  const color = item.color || "#22d3ee";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        key={item._id || item.title}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-2xl overflow-hidden w-full max-w-3xl border"
        style={{ background: "#071116", borderColor: color + "35" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Preview area */}
        <div className="relative" style={{ aspectRatio: "16/9" }}>
          {item.videoUrl ? (
            <video src={item.videoUrl} controls autoPlay muted loop playsInline className="w-full h-full object-contain bg-black" />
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
                aria-label="Previous motion piece"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-black/70 text-white hover:text-[#22d3ee]"
              >
                <FiArrowLeft size={15} />
              </button>
            )}
            {hasNext && (
              <button
                onClick={() => onSelect(items[currentIdx + 1])}
                aria-label="Next motion piece"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-black/70 text-white hover:text-[#22d3ee]"
              >
                <FiArrowRight size={15} />
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-black/70 text-white hover:text-[#38bdf8]"
            >
              <FiX size={16} />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <span
                className="text-xs font-medium mb-1 block"
                style={{ color, fontFamily: "var(--font-display)" }}
              >
                {item.type || item.category}
                {item.duration ? ` · ${item.duration}` : ""}
              </span>
              <h3 className="text-white text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                {item.title}
              </h3>
            </div>
          </div>
          <p className="text-[#A0A0A0] text-sm leading-relaxed mb-4">{item.description}</p>
          <div className="flex flex-wrap gap-2">
            {(item.tags || []).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs border"
                style={{ borderColor: color + "30", color, background: color + "08" }}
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

export default function MotionGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [items, setItems] = useState(FALLBACK_MOTION);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    let active = true;
    getReels({ category: "Motion" })
      .then((res) => {
        if (active && res.data?.length) setItems(res.data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    activeFilter === "All"
      ? items
      : items.filter((i) => (i.type || i.category) === activeFilter);

  return (
    <section ref={ref} className="section-padding" style={{ background: "#03080a" }}>
      <div className="site-container">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-10 justify-center"
        >
          {TYPES.map((t) => {
            const isActive = activeFilter === t;
            return (
              <button
                key={t}
                onClick={() => setActiveFilter(t)}
                className="relative px-4 py-2 rounded-full text-xs font-medium transition-colors duration-300"
                style={{
                  color: isActive ? "#03080a" : "#A0A0A0",
                  border: isActive ? "1px solid transparent" : "1px solid rgba(34,211,238,0.2)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="motion-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: "#22d3ee" }}
                  />
                )}
                <span className="relative z-10">{t}</span>
              </button>
            );
          })}
          {loading && (
            <span className="flex items-center gap-1.5 text-xs ml-2" style={{ color: "#22d3ee" }}>
              <FiLoader size={12} className="animate-spin" /> Syncing…
            </span>
          )}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            {filtered.map((item, i) => (
              <MotionCard
                key={item._id || i}
                item={item}
                index={i}
                inView={inView}
                onExpand={setExpanded}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-[#555]" style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}>
              No items in this category yet.
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {expanded && (
          <MotionModal
            item={expanded}
            items={filtered}
            onClose={() => setExpanded(null)}
            onSelect={setExpanded}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
