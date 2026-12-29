"use client";

import { motion } from "framer-motion";

const BAR_HEIGHTS = [32, 68, 48, 86, 56, 94, 42, 74, 60];

export default function ProceduralMotionCanvas({
  preset = "orbit",
  color = "#22d3ee",
  title = "Motion",
  active = false,
  compact = false,
}) {
  const secondary = color === "#22d3ee" ? "#38bdf8" : "#22d3ee";

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center select-none"
      style={{
        background: `radial-gradient(circle at 50% 45%, ${color}16 0%, #090909 70%)`,
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${color}0c 1px, transparent 1px), linear-gradient(90deg, ${color}0c 1px, transparent 1px)`,
          backgroundSize: compact ? "22px 22px" : "30px 30px",
        }}
      />

      {preset === "orbit" && (
        <div className="relative flex items-center justify-center">
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full border"
              style={{
                width: (compact ? 48 : 76) * ring * 0.72,
                height: (compact ? 48 : 76) * ring * 0.72,
                borderColor: ring === 2 ? `${secondary}55` : `${color}45`,
                borderStyle: ring === 2 ? "dashed" : "solid",
              }}
              animate={{
                rotate: ring % 2 === 0 ? -360 : 360,
                scale: active ? [1, 1.06, 1] : 1,
              }}
              transition={{
                rotate: { duration: 6 + ring * 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          ))}
          <motion.div
            animate={{ scale: active ? [1, 1.2, 1] : [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full flex items-center justify-center font-bold"
            style={{
              width: compact ? 38 : 54,
              height: compact ? 38 : 54,
              background: `${color}18`,
              border: `1.5px solid ${color}`,
              color,
              fontFamily: "var(--font-display)",
              fontSize: compact ? "0.7rem" : "0.95rem",
              boxShadow: `0 0 28px ${color}40`,
            }}
          >
            AA
          </motion.div>
        </div>
      )}

      {preset === "pulse-bars" && (
        <div className="flex items-end gap-1.5 h-24 px-4">
          {BAR_HEIGHTS.map((h, idx) => (
            <motion.div
              key={idx}
              className="rounded-t-sm"
              style={{
                width: compact ? 6 : 10,
                background: idx % 3 === 0 ? secondary : color,
                opacity: 0.85,
                boxShadow: `0 0 12px ${idx % 3 === 0 ? secondary : color}50`,
              }}
              animate={{
                height: active
                  ? [`${h * 0.35}%`, `${h}%`, `${h * 0.45}%`]
                  : [`${h * 0.45}%`, `${h * 0.7}%`, `${h * 0.45}%`],
              }}
              transition={{
                duration: 1.1 + (idx % 4) * 0.2,
                repeat: Infinity,
                delay: idx * 0.08,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {preset === "kinetic" && (
        <div className="flex flex-col items-center gap-1.5 px-4 text-center">
          {["CRAFT", "MOTION", "STORY"].map((word, idx) => (
            <motion.div
              key={word}
              animate={{
                x: active ? [idx % 2 === 0 ? -10 : 10, idx % 2 === 0 ? 10 : -10, 0] : 0,
                opacity: [0.65, 1, 0.65],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: idx * 0.25,
                ease: "easeInOut",
              }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: compact ? "0.85rem" : "1.35rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: idx === 1 ? color : "#ffffff",
                WebkitTextStroke: idx === 2 ? `1px ${secondary}` : "none",
                WebkitTextFillColor: idx === 2 ? "transparent" : undefined,
              }}
            >
              {word}
            </motion.div>
          ))}
        </div>
      )}

      {preset === "morph" && (
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{
              borderRadius: [
                "42% 58% 70% 30% / 45% 45% 55% 55%",
                "65% 35% 40% 60% / 60% 35% 65% 40%",
                "38% 62% 55% 45% / 35% 60% 40% 65%",
                "42% 58% 70% 30% / 45% 45% 55% 55%",
              ],
              rotate: [0, 120, 240, 360],
              scale: active ? [1, 1.12, 1] : 1,
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: compact ? 84 : 130,
              height: compact ? 84 : 130,
              background: `linear-gradient(135deg, ${color}35, ${secondary}25)`,
              border: `1.5px solid ${color}70`,
              boxShadow: `0 0 40px ${color}25`,
            }}
          />
          <span
            className="absolute text-[10px] uppercase tracking-[0.25em] text-white/80"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title.split(" ")[0]}
          </span>
        </div>
      )}

      {preset === "ui-cards" && (
        <div className="flex flex-col gap-2 w-4/5 max-w-[200px]">
          {[0, 1, 2].map((row) => (
            <motion.div
              key={row}
              className="rounded-lg border px-3 py-2 flex items-center justify-between"
              style={{
                background: "#121212cc",
                borderColor: row === 1 ? `${color}55` : "#242424",
              }}
              animate={{
                x: active ? [0, row === 1 ? 8 : -4, 0] : 0,
                borderColor: row === 1 ? [color + "40", color, color + "40"] : "#242424",
              }}
              transition={{ duration: 2, repeat: Infinity, delay: row * 0.2 }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: row === 1 ? color : secondary }}
              />
              <span className="h-1.5 rounded-full bg-white/15 flex-1 mx-2.5" />
              <span className="text-[9px] font-mono" style={{ color }}>
                60fps
              </span>
            </motion.div>
          ))}
        </div>
      )}

      {preset === "wave" && (
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 11 }, (_, i) => (
            <motion.span
              key={i}
              className="rounded-full"
              style={{
                width: compact ? 4 : 6,
                background: i % 2 === 0 ? color : secondary,
              }}
              animate={{
                height: active ? [14, 56, 14] : [12, 34, 12],
                opacity: [0.45, 1, 0.45],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {preset === "glitch" && (
        <motion.div
          animate={{
            x: active ? [0, -3, 3, -1, 0] : [0, -1, 1, 0],
            textShadow: [
              `-2px 0 ${secondary}, 2px 0 ${color}`,
              `2px 0 ${secondary}, -2px 0 ${color}`,
              `-2px 0 ${secondary}, 2px 0 ${color}`,
            ],
          }}
          transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 1.4 }}
          className="text-center px-3"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: compact ? "0.95rem" : "1.5rem",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "0.08em",
          }}
        >
          {title.split(" ").slice(0, 2).join(" ").toUpperCase()}
        </motion.div>
      )}

      {preset === "grid-scan" && (
        <div className="relative w-36 h-20 rounded-xl border border-white/10 overflow-hidden bg-black/50 flex items-center justify-center">
          <motion.div
            className="absolute left-0 right-0 h-[2px]"
            style={{ background: color, boxShadow: `0 0 12px ${color}` }}
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          />
          <span
            className="text-[10px] tracking-[0.25em] uppercase"
            style={{ color, fontFamily: "var(--font-display)" }}
          >
            LIVE REEL
          </span>
        </div>
      )}
    </div>
  );
}
