"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiLinkedin,
  FiGithub,
  FiSend,
  FiCopy,
  FiCheck,
} from "react-icons/fi";
import { sendMessage } from "@/lib/api";
import { SITE_CONFIG } from "@/data/portfolioData";

const ICON_MAP = {
  linkedin: FiLinkedin,
  github: FiGithub,
  mail: FiMail,
};

const socials = SITE_CONFIG.socials.map((s) => ({
  icon: ICON_MAP[s.key] || FiGithub,
  label: s.label,
  handle: s.handle,
  href: s.href,
}));

const SERVICE_OPTIONS = [
  "AI Workflow & Agent Automation",
  "Performance Growth & A/B Funnels",
  "Full-Stack SaaS & Web Apps",
  "Explainable ML & Data Systems",
  "CRM & MarTech Integrations",
  "Client Website / Freelance",
  "Other",
];

export default function ContactMain() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    budget: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    if (!service) return;
    const t = setTimeout(() => {
      setForm((prev) => ({ ...prev, service }));
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const copyValue = (val) => {
    navigator.clipboard
      ?.writeText(val)
      .then(() => {
        setCopied(val);
        setTimeout(() => setCopied(""), 1800);
      })
      .catch(() => {});
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(form);
      setStatus("sent");
      setForm({ name: "", email: "", budget: "", service: "", message: "" });
    } catch (err) {
      setStatus("error");
      console.error(err);
    }
  };

  const inputStyle = {
    background: "#071116",
    border: "1px solid rgba(34,211,238,0.2)",
    color: "#FFFFFF",
    outline: "none",
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = "#22d3ee";
    e.target.style.boxShadow = "0 0 0 2px rgba(34, 211, 238,0.08)";
  };
  const handleBlur = (e) => {
    e.target.style.borderColor = "rgba(34,211,238,0.2)";
    e.target.style.boxShadow = "none";
  };

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: "#03080a" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — Info + Socials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-8"
          >
            <div
              className="rounded-2xl p-6 border space-y-5"
              style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
            >
              <h3
                className="text-white font-semibold"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem" }}
              >
                Direct Contact
              </h3>

              {[
                {
                  icon: FiMail,
                  label: "Email",
                  value: SITE_CONFIG.email,
                  href: `mailto:${SITE_CONFIG.email}`,
                  copyable: true,
                },
                {
                  icon: FiPhone,
                  label: "Phone",
                  value: SITE_CONFIG.phone,
                  href: `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`,
                  copyable: true,
                },
                {
                  icon: FiMapPin,
                  label: "Location",
                  value: SITE_CONFIG.location,
                  href: null,
                },
              ].map(({ icon: Icon, label, value, href, copyable }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(34, 211, 238,0.08)", color: "#22d3ee" }}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#555555] text-[11px] mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-[#A0A0A0] text-sm hover:text-[#22d3ee] transition-colors duration-200 truncate block"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-[#A0A0A0] text-sm">{value}</p>
                    )}
                  </div>
                  {copyable && (
                    <button
                      type="button"
                      onClick={() => copyValue(value)}
                      aria-label={`Copy ${label}`}
                      className="p-2 rounded-lg text-[#666] hover:text-[#22d3ee] transition-colors"
                    >
                      {copied === value ? (
                        <FiCheck size={14} className="text-[#22d3ee]" />
                      ) : (
                        <FiCopy size={14} />
                      )}
                    </button>
                  )}
                </div>
              ))}

              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl"
                style={{
                  background: "rgba(34, 211, 238,0.05)",
                  border: "1px solid rgba(34, 211, 238,0.15)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
                  style={{ background: "#22d3ee" }}
                />
                <span className="text-[#22d3ee] text-xs font-medium">
                  {SITE_CONFIG.availability}
                </span>
              </div>
            </div>

            <div
              className="rounded-2xl p-6 border"
              style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
            >
              <h3
                className="text-white font-semibold mb-5"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem" }}
              >
                Profiles &amp; Links
              </h3>
              <div className="space-y-3">
                {socials.map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 group"
                    style={{ borderColor: "#1a1a1a", background: "#071116" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(34, 211, 238,0.3)";
                      e.currentTarget.style.background = "rgba(34, 211, 238,0.03)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#1a1a1a";
                      e.currentTarget.style.background = "#071116";
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                      style={{ background: "#1a1a1a", color: "#888" }}
                    >
                      <Icon size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-white text-xs font-medium">{label}</p>
                      <p className="text-[#666] text-[11px] truncate">{handle}</p>
                    </div>
                    <span className="ml-auto text-[#444] text-xs group-hover:text-[#22d3ee] transition-colors">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-8 border space-y-5"
              style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
            >
              <h3
                className="text-white font-semibold mb-2"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem" }}
              >
                Send a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#666] text-xs mb-2 block">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl text-sm placeholder-[#3a3a3a] transition-all duration-200"
                    style={inputStyle}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
                <div>
                  <label className="text-[#666] text-xs mb-2 block">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl text-sm placeholder-[#3a3a3a] transition-all duration-200"
                    style={inputStyle}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#666] text-xs mb-2 block">Topic / Service</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 appearance-none"
                    style={{ ...inputStyle, color: form.service ? "#FFF" : "#555" }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    <option value="" disabled>
                      Select a service or role
                    </option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s} style={{ background: "#111" }}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[#666] text-xs mb-2 block">Scope / Budget</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 appearance-none"
                    style={{ ...inputStyle, color: form.budget ? "#FFF" : "#555" }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    <option value="" disabled>
                      Select scope
                    </option>
                    {[
                      "Full-Time / Internship Role",
                      "Part-Time Consulting",
                      "Project-Based (< ₹15,000)",
                      "Project-Based (₹15,000+)",
                      "Let's Discuss",
                    ].map((b) => (
                      <option key={b} value={b} style={{ background: "#111" }}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[#666] text-xs mb-2 block">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell me about the role, automation workflow, growth funnel, or product you want to build..."
                  className="w-full px-4 py-3 rounded-xl text-sm placeholder-[#3a3a3a] resize-none transition-all duration-200"
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 py-4 rounded-xl"
                  style={{
                    background: "rgba(34, 211, 238,0.08)",
                    border: "1px solid rgba(34, 211, 238,0.2)",
                  }}
                >
                  <span className="text-[#22d3ee] text-sm font-semibold">
                    Message sent! I&apos;ll reply within 24 hours.
                  </span>
                </motion.div>
              ) : status === "error" ? (
                <div className="space-y-3">
                  <div
                    className="flex items-center justify-center gap-2 py-4 rounded-xl"
                    style={{
                      background: "rgba(56, 189, 248,0.08)",
                      border: "1px solid rgba(56, 189, 248,0.2)",
                      color: "#38bdf8",
                    }}
                  >
                    <span className="text-sm font-semibold">
                      Failed to send — please email {SITE_CONFIG.email} directly.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus(null)}
                    className="w-full py-3 rounded-xl text-sm border transition-colors duration-200"
                    style={{ borderColor: "rgba(34,211,238,0.2)", color: "#A0A0A0" }}
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-sm transition-all duration-300"
                  style={{
                    background: status === "sending" ? "rgba(34, 211, 238,0.4)" : "#22d3ee",
                    color: "#03080a",
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "sending")
                      e.currentTarget.style.boxShadow = "0 0 30px rgba(34, 211, 238,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <FiSend size={16} />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
