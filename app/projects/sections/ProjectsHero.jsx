"use client";

import { motion } from "framer-motion";

export default function ProjectsHero() {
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
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(56, 189, 248,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[#22d3ee] text-sm tracking-[0.3em] uppercase font-medium mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Portfolio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-none"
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
            Work
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-[#A0A0A0] text-lg max-w-xl mx-auto"
        >
          Production builds across AI automation, A/B growth funnels, explainable
          ML fraud detection, multi-tenant SaaS, and client web platforms.
        </motion.p>
      </div>
    </section>
  );
}
