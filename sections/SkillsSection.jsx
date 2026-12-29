"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { SKILL_PILLARS } from "@/data/portfolioData";
import TechSpotlightBackdrop from "@/components/TechSpotlightBackdrop";

const allTools = Array.from(new Set(SKILL_PILLARS.flatMap((g) => g.tools)));

function SkillBar({ name, level, color, delay, inView }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[#A0A0A0] text-sm">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>
          {level}%
        </span>
      </div>
      <div
        className="h-[2px] w-full rounded-full overflow-hidden"
        style={{ background: "rgba(34,211,238,0.2)" }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(to right, ${color}, ${color}80)`,
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.2)" }}
    >
      <TechSpotlightBackdrop className="section-padding">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="site-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p
            className="text-[#22d3ee] text-[13px] tracking-[0.22em] uppercase font-mono-hud mb-4"
          >
            [technical_stack]
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Skills &amp;{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Systems
            </span>
          </h2>
        </motion.div>

        {/* Skill bars grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {SKILL_PILLARS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.15 }}
              className="rounded-2xl p-8 border"
              style={{
                background: "#071116",
                borderColor: "rgba(34,211,238,0.2)",
              }}
            >
              {/* Category header */}
              <div className="flex items-center justify-center gap-3 mb-8">
                <div
                  className="w-2 h-6 rounded-full"
                  style={{ background: group.color }}
                />
                <h3
                  className="font-semibold text-white"
                  style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}
                >
                  {group.category}
                </h3>
              </div>

              {/* Skill bars */}
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={group.color}
                  delay={gi * 0.15 + si * 0.08}
                  inView={inView}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tools clickable explorer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <p
            className="text-center text-[#666666] text-xs tracking-[0.25em] uppercase mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tools &amp; APIs — Click any skill to filter matching works
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {allTools.map((tool, i) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.025 }}
              >
                <Link
                  href={`/projects?skill=${encodeURIComponent(tool)}`}
                  className="inline-block px-4 py-2 rounded-full text-xs border transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    borderColor: "rgba(34,211,238,0.2)",
                    color: "#A0A0A0",
                    background: "#071116",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#22d3ee";
                    e.currentTarget.style.color = "#22d3ee";
                    e.currentTarget.style.background = "rgba(34, 211, 238,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)";
                    e.currentTarget.style.color = "#A0A0A0";
                    e.currentTarget.style.background = "#071116";
                  }}
                >
                  {tool}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      </TechSpotlightBackdrop>
    </section>
  );
}
