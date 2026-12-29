"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiPlay, FiX, FiMaximize2, FiLoader, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { getReels } from "@/lib/api";
import { FALLBACK_REELS } from "@/data/portfolioData";
import ProceduralMotionCanvas from "@/components/ProceduralMotionCanvas";

const FILTERS = ["All", "Automotive", "Commercial", "Brand & Social", "Events", "Fintech"];

function ReelCard({ reel, index, inView, onExpand }) {
  const videoRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const color = reel.color || "#22d3ee";

  const handleMouseEnter = useCallback(() => {
    setHovering(true);
    if (videoRef.current && reel.videoUrl) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [reel.videoUrl]);

  const handleMouseLeave = useCallback(() => {
    setHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  const cardStyle = {
    background: "#071116",
    borderColor: hovering ? `${color}55` : "rgba(34,211,238,0.2)",
    boxShadow: hovering ? `0 20px 60px ${color}15` : "none",
    transform: hovering ? "translateY(-4px)" : "translateY(0)",
    aspectRatio: "9/16",
    maxHeight: "480px",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500"
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onExpand(reel)}
    >
      {/* Thumbnail / Interactive canvas */}
      {reel.thumbnailUrl ? (
        <img
          src={reel.thumbnailUrl}
          alt={reel.title}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          style={{ opacity: hovering && loaded ? 0 : 1 }}
        />
      ) : (
        <div className="absolute inset-0">
          <ProceduralMotionCanvas
            preset={reel.motionPreset || "wave"}
            color={color}
            title={reel.title}
            active={hovering}
            compact
          />
        </div>
      )}

      {/* Video element (muted autoplay on hover) */}
      {reel.videoUrl && (
        <video
          ref={videoRef}
          src={reel.videoUrl}
          muted
          playsInline
          loop
          preload="none"
          onLoadedData={() => setLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          style={{ opacity: hovering && loaded ? 1 : 0 }}
        />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to top, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.2) 50%, transparent 100%)",
        }}
      />

      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <span
          className="px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md"
          style={{
            background: color + "20",
            color,
            border: `1px solid ${color}40`,
          }}
        >
          {reel.category}
        </span>
      </div>

      {/* Expand icon */}
      <button
        aria-label={`Expand ${reel.title}`}
        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "rgba(0,0,0,0.6)", color: "#fff" }}
        onClick={(e) => {
          e.stopPropagation();
          onExpand(reel);
        }}
      >
        <FiMaximize2 size={13} />
      </button>

      {/* Play indicator on hover */}
      <AnimatePresence>
        {hovering && !reel.videoUrl && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.65)", color, border: `1px solid ${color}55` }}
            >
              <FiPlay size={22} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-white font-semibold text-sm mb-1 leading-tight">{reel.title}</p>
        <div className="flex items-center justify-between">
          <p className="text-[#888888] text-xs line-clamp-2">{reel.description}</p>
          {reel.duration && (
            <span className="text-[#22d3ee] text-xs font-mono ml-2 flex-shrink-0">{reel.duration}</span>
          )}
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex flex-wrap gap-1">
            {(reel.tags || []).slice(0, 2).map((tag) => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#666" }}>
                {tag}
              </span>
            ))}
          </div>
          {reel.views && (
            <span className="text-[10px] font-mono" style={{ color }}>
              {reel.views}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ReelModal({ reel, reels, onClose, onSelect }) {
  const currentIdx = reels.findIndex((r) => (r._id || r.title) === (reel._id || reel.title));
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < reels.length - 1;
  const color = reel.color || "#22d3ee";

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onSelect(reels[currentIdx - 1]);
      if (e.key === "ArrowRight" && hasNext) onSelect(reels[currentIdx + 1]);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, hasPrev, hasNext, currentIdx, reels, onSelect]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        key={reel._id || reel.title}
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative flex flex-col rounded-2xl overflow-hidden w-full max-w-sm border"
        style={{ height: "min(86vh, 720px)", background: "#071116", borderColor: `${color}40` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-1 min-h-0 bg-black">
          {reel.videoUrl ? (
            <video
              src={reel.videoUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <ProceduralMotionCanvas
              preset={reel.motionPreset || "wave"}
              color={color}
              title={reel.title}
              active
            />
          )}

          <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
            {hasPrev && (
              <button
                onClick={() => onSelect(reels[currentIdx - 1])}
                aria-label="Previous reel"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-black/75 text-white hover:text-[#22d3ee]"
              >
                <FiArrowLeft size={15} />
              </button>
            )}
            {hasNext && (
              <button
                onClick={() => onSelect(reels[currentIdx + 1])}
                aria-label="Next reel"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-black/75 text-white hover:text-[#22d3ee]"
              >
                <FiArrowRight size={15} />
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close reel"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-black/75 text-white hover:text-[#38bdf8]"
            >
              <FiX size={16} />
            </button>
          </div>
        </div>

        <div className="flex-shrink-0 border-t border-white/10 bg-[#071116] p-4">
          <p className="text-white font-semibold text-sm mb-1">{reel.title}</p>
          <p className="text-[#A0A0A0] text-xs mb-1.5 line-clamp-2">{reel.description}</p>
          <p className="text-[11px] font-mono" style={{ color }}>
            {reel.category} · {reel.duration}
            {reel.views ? ` · ${reel.views}` : ""}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ReelsGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [reels, setReels] = useState(FALLBACK_REELS);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    let active = true;
    getReels()
      .then((res) => {
        if (active && res.data?.length) setReels(res.data);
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
    activeFilter === "All" ? reels : reels.filter((r) => r.category === activeFilter);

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
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="relative px-4 py-2 rounded-full text-xs font-medium transition-colors duration-300"
                style={{
                  color: isActive ? "#fff" : "#A0A0A0",
                  border: isActive ? "1px solid transparent" : "1px solid rgba(34,211,238,0.2)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="reels-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: "#38bdf8" }}
                  />
                )}
                <span className="relative z-10">{f}</span>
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
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filtered.map((reel, i) => (
            <ReelCard
              key={reel._id || reel.id || i}
              reel={reel}
              index={i}
              inView={inView}
              onExpand={setExpanded}
            />
          ))}
        </div>

        {filtered.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-[#555]" style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}>
              No reels in this category yet.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {expanded && (
          <ReelModal
            reel={expanded}
            reels={filtered}
            onClose={() => setExpanded(null)}
            onSelect={setExpanded}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
