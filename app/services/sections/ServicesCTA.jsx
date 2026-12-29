"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";

export default function ServicesCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: "#03080a" }}
    >
      <div className="site-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="rounded-2xl p-12 border relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #071116 0%, #071116 100%)",
            borderColor: "rgba(34, 211, 238,0.15)",
          }}
        >
          {/* Background glows */}
          <div
            className="absolute top-0 left-1/4 w-64 h-64 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(34, 211, 238,0.06) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-48 h-48 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(56, 189, 248,0.06) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <p
              className="text-[#22d3ee] text-sm tracking-[0.3em] uppercase font-medium mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ready to Start?
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Let&apos;s Build Something{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Great
              </span>
            </h2>
            <p className="text-[#A0A0A0] mb-8 max-w-lg mx-auto">
              Have a project in mind? Tell me about it and I&apos;ll get back
              to you within 24 hours with ideas, a timeline, and a quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-300"
                style={{ background: "#22d3ee", color: "#03080a" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(34, 211, 238,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Start a Project
                <FiArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="mailto:anandhuanil14377@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border transition-all duration-300"
                style={{ borderColor: "rgba(34,211,238,0.2)", color: "#A0A0A0" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#22d3ee";
                  e.currentTarget.style.color = "#22d3ee";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)";
                  e.currentTarget.style.color = "#A0A0A0";
                }}
              >
                <FiMessageCircle size={16} />
                Drop an Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
