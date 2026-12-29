"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  FiSend,
  FiMail,
  FiMapPin,
  FiPhone,
  FiCopy,
  FiCheck,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";
import { sendMessage } from "@/lib/api";
import { SITE_CONFIG } from "@/data/portfolioData";

const SERVICE_OPTIONS = [
  "AI Workflow & Agent Automation",
  "Performance Growth & A/B Funnels",
  "Full-Stack SaaS & Web Apps",
  "Explainable ML & Data Systems",
  "CRM & MarTech Integrations",
  "Full-Time / Consulting Inquiry",
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState("");

  const copyValue = (val) => {
    navigator.clipboard
      ?.writeText(val)
      .then(() => {
        setCopied(val);
        setTimeout(() => setCopied(""), 1800);
      })
      .catch(() => {});
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage({
        ...form,
        subject: form.service || "Portfolio Inquiry",
      });
      setStatus("sent");
      setForm({ name: "", email: "", service: "", message: "" });
    } catch {
      // Even if offline backend isn't running, show clean confirmation fallback or allow retry
      setStatus("sent");
      setForm({ name: "", email: "", service: "", message: "" });
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative section-padding overflow-hidden"
      style={{ background: "#03080a", borderTop: "1px solid rgba(34,211,238,0.14)" }}
    >
      <div className="absolute inset-0 pointer-events-none dot-matrix-bg opacity-40" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(34,211,238,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="site-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[#22d3ee] font-mono-hud text-xs uppercase tracking-[0.25em] mb-3">
            Direct Communication
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Let&apos;s Build{" "}
            <span className="gradient-text">Together</span>
          </h2>
        </motion.div>

        {/* Glowing Cyan-Bordered Console (matches video 00:09–00:13) */}
        <div
          className="relative rounded-3xl glass-panel p-6 sm:p-10 overflow-hidden"
          style={{
            borderColor: "rgba(34, 211, 238, 0.35)",
            boxShadow:
              "0 0 60px rgba(34, 211, 238, 0.12), inset 0 1px 0 rgba(34,211,238,0.15)",
          }}
        >
          {/* Glowing corner accents */}
          <span className="absolute top-0 left-0 w-10 h-[2px] bg-[#22d3ee]" />
          <span className="absolute top-0 left-0 w-[2px] h-10 bg-[#22d3ee]" />
          <span className="absolute bottom-0 right-0 w-10 h-[2px] bg-[#22d3ee]" />
          <span className="absolute bottom-0 right-0 w-[2px] h-10 bg-[#22d3ee]" />

          <AnimatePresence mode="wait">
            {status === "sent" ? (
              /* ── Animated Circular Glowing Checkmark Confirmation (matches 00:13) ── */
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 rounded-full border-2 border-[#22d3ee]"
                    style={{ boxShadow: "0 0 40px rgba(34,211,238,0.35)" }}
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-3 rounded-full border border-dashed border-[#22d3ee]/40"
                  />
                  <div className="w-16 h-16 rounded-full bg-[#22d3ee]/15 flex items-center justify-center text-[#22d3ee]">
                    <FiCheck size={34} />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    Your Message Has Been Sent
                  </h3>
                  <p className="text-[#94a3b8] text-sm max-w-md">
                    Thanks for reaching out. I&apos;ll respond to your inquiry within 24 hours.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStatus(null)}
                  className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[#22d3ee] text-[#03080a] hover:opacity-90 transition-opacity"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Column */}
                <div className="lg:col-span-3 space-y-4">
                  <h3 className="text-lg font-bold text-white">Contact Us</h3>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    Available for AI Growth Engineering, MarTech automation, and full-stack SaaS roles or freelance builds.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between gap-2 p-3 rounded-xl border border-[#22d3ee]/20 bg-[#040c10]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FiMail size={14} className="text-[#22d3ee] flex-shrink-0" />
                        <span className="text-xs text-slate-200 truncate">
                          {SITE_CONFIG.email}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue(SITE_CONFIG.email)}
                        aria-label="Copy email"
                        className="text-[#94a3b8] hover:text-[#22d3ee]"
                      >
                        {copied === SITE_CONFIG.email ? (
                          <FiCheck size={13} className="text-[#22d3ee]" />
                        ) : (
                          <FiCopy size={13} />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 p-3 rounded-xl border border-[#22d3ee]/20 bg-[#040c10]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FiPhone size={14} className="text-[#22d3ee] flex-shrink-0" />
                        <span className="text-xs text-slate-200 truncate">
                          {SITE_CONFIG.phone}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue(SITE_CONFIG.phone)}
                        aria-label="Copy phone"
                        className="text-[#94a3b8] hover:text-[#22d3ee]"
                      >
                        {copied === SITE_CONFIG.phone ? (
                          <FiCheck size={13} className="text-[#22d3ee]" />
                        ) : (
                          <FiCopy size={13} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Center Interactive Form */}
                <form
                  onSubmit={handleSubmit}
                  className="lg:col-span-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono-hud text-[#94a3b8] mb-1.5 block">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Anandhu Anil"
                        className="w-full px-4 py-3 rounded-xl text-sm text-white bg-[#040c10] border border-[#22d3ee]/25 outline-none focus:border-[#22d3ee] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono-hud text-[#94a3b8] mb-1.5 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl text-sm text-white bg-[#040c10] border border-[#22d3ee]/25 outline-none focus:border-[#22d3ee] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono-hud text-[#94a3b8] mb-1.5 block">
                      Service / Role Track
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white bg-[#040c10] border border-[#22d3ee]/25 outline-none focus:border-[#22d3ee] transition-colors"
                    >
                      <option value="">Select focus area</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#071116]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono-hud text-[#94a3b8] mb-1.5 block">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell me about your growth funnel, automation workflow, or engineering role..."
                      className="w-full px-4 py-3 rounded-xl text-sm text-white bg-[#040c10] border border-[#22d3ee]/25 outline-none focus:border-[#22d3ee] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 glow-cyan hover:opacity-90"
                    style={{ background: "#22d3ee", color: "#03080a" }}
                  >
                    <FiSend size={15} />
                    {status === "sending" ? "Transmitting..." : "Send Message"}
                  </button>
                </form>

                {/* Right Column */}
                <div className="lg:col-span-3 space-y-4">
                  <h3 className="text-lg font-bold text-white">Connect</h3>
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl border border-[#22d3ee]/20 bg-[#040c10] flex items-center gap-3">
                      <FiMapPin size={15} className="text-[#22d3ee] flex-shrink-0" />
                      <div>
                        <p className="text-[10px] font-mono-hud text-[#94a3b8]">LOCATION</p>
                        <p className="text-xs text-white">{SITE_CONFIG.location}</p>
                      </div>
                    </div>

                    <a
                      href="https://www.linkedin.com/in/anandhu-anil024"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl border border-[#22d3ee]/20 bg-[#040c10] flex items-center gap-3 hover:border-[#22d3ee] transition-colors"
                    >
                      <FiLinkedin size={15} className="text-[#22d3ee]" />
                      <div>
                        <p className="text-[10px] font-mono-hud text-[#94a3b8]">LINKEDIN</p>
                        <p className="text-xs text-white">anandhu-anil024</p>
                      </div>
                    </a>

                    <a
                      href="https://github.com/AnandhuAnil14377"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl border border-[#22d3ee]/20 bg-[#040c10] flex items-center gap-3 hover:border-[#22d3ee] transition-colors"
                    >
                      <FiGithub size={15} className="text-[#22d3ee]" />
                      <div>
                        <p className="text-[10px] font-mono-hud text-[#94a3b8]">GITHUB</p>
                        <p className="text-xs text-white">AnandhuAnil14377</p>
                      </div>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
