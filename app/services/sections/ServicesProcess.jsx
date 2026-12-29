"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We start with a conversation — understanding your goals, audience, vision, and project requirements in depth.",
    color: "#22d3ee",
  },
  {
    number: "02",
    title: "Strategy & Plan",
    description:
      "I build a clear roadmap: timeline, deliverables, tools, and creative direction — no guesswork, just clarity.",
    color: "#38bdf8",
  },
  {
    number: "03",
    title: "Creation",
    description:
      "This is where the magic happens. Design, build, animate, and edit with full focus and craft until it's right.",
    color: "#22d3ee",
  },
  {
    number: "04",
    title: "Review & Refine",
    description:
      "You review, give feedback, and I refine. We iterate until the work exceeds your expectations.",
    color: "#38bdf8",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "Final files delivered in all required formats, fully documented and ready to launch or hand off.",
    color: "#22d3ee",
  },
];

export default function ServicesProcess() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: "#03080a", borderTop: "1px solid #071116" }}
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="text-[#22d3ee] text-sm tracking-[0.3em] uppercase font-medium mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            How I Work
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Process
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map(({ number, title, description, color }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-2xl p-5 border group transition-all duration-300"
              style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = color + "40";
                e.currentTarget.style.background = color + "05";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)";
                e.currentTarget.style.background = "#071116";
              }}
            >
              <span
                className="block text-4xl font-bold mb-4 opacity-20"
                style={{ color, fontFamily: "var(--font-display)" }}
              >
                {number}
              </span>
              <h3
                className="text-white font-semibold mb-2"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}
              >
                {title}
              </h3>
              <p className="text-[#555555] text-xs leading-relaxed">
                {description}
              </p>

              {/* Connector arrow — hidden on last */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute -right-[10px] top-1/2 -translate-y-1/2 z-10 text-[#333333]"
                >
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
