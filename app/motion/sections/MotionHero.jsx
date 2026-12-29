"use client";

import { motion } from "framer-motion";

export default function MotionHero() {
  return (
    <section
      className="relative min-h-[55vh] flex flex-col items-center justify-center overflow-hidden pt-24"
      style={{ background: "#03080a" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(34, 211, 238,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Floating animated shapes */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 6 + i * 4,
            height: 6 + i * 4,
            background: i % 2 === 0 ? "#22d3ee" : "#38bdf8",
            opacity: 0.3,
            top: `${20 + i * 18}%`,
            left: `${10 + i * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      <div className="site-container relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[#22d3ee] text-sm tracking-[0.3em] uppercase font-medium mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Animation & Motion
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-none"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Motion{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Graphics
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-[#A0A0A0] text-lg max-w-xl mx-auto"
        >
          Logo animations, typography motion, UI design in motion, and Lottie
          files — hover to preview each piece.
        </motion.p>
      </div>
    </section>
  );
}
