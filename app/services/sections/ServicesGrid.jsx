"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  FiCpu,
  FiTrendingUp,
  FiCode,
  FiShield,
  FiZap,
  FiLayers,
  FiArrowRight,
} from "react-icons/fi";

const services = [
  {
    icon: FiCpu,
    title: "AI Workflow & Agent Automation",
    color: "#22d3ee",
    tagline: "Eliminate manual ops with n8n & LLMs",
    description:
      "End-to-end n8n, Zapier, and webhook pipelines powered by OpenAI, Claude, and Gemini APIs for content workflows, lead enrichment, and human-in-the-loop review.",
    deliverables: [
      "n8n & LangChain AI Agents",
      "OpenAI / Claude / Gemini Pipelines",
      "Zapier & Custom Webhooks",
      "Automated Content & Script Drafts",
      "Human-Review Guardrails",
    ],
    badge: "AI & Automation",
  },
  {
    icon: FiTrendingUp,
    title: "Performance Growth & A/B Funnels",
    color: "#38bdf8",
    tagline: "Code & campaigns that bring in leads",
    description:
      "Conversion landing pages with built-in A/B testing, 4-step GA4 event tracking, UTM attribution, Meta & Google Ads creative testing, and statistical lift analysis.",
    deliverables: [
      "A/B Experiment Landing Pages",
      "Meta & Google Ads Management",
      "GA4 4-Step Funnel Tracking",
      "CTR & Cost-Per-Lead Optimization",
      "Statistical Lift Calculators",
    ],
    badge: "Growth & MarTech",
  },
  {
    icon: FiCode,
    title: "Full-Stack SaaS & Web Apps",
    color: "#22d3ee",
    tagline: "Multi-tenant TypeScript & MERN systems",
    description:
      "Scalable web applications and client websites engineered with React.js, Next.js, TypeScript, Node.js, MongoDB, and PostgreSQL — built for speed and security.",
    deliverables: [
      "Multi-Tenant SaaS (tenantId + RBAC)",
      "MERN & Next.js Web Platforms",
      "JWT Auth & REST APIs",
      "Business & Export Websites",
      "Responsive Tailwind UI",
    ],
    badge: "Full-Stack SaaS",
  },
  {
    icon: FiShield,
    title: "Explainable ML & Data Systems",
    color: "#38bdf8",
    tagline: "Audit risk & anomalies you can inspect",
    description:
      "Applied machine learning and graph analytics tools built in Python (Scikit-learn, SHAP, NetworkX, Pandas) to flag anomalies and reconcile high-volume records.",
    deliverables: [
      "CSV/Excel Anomaly Pipelines",
      "SHAP Feature Explanations",
      "NetworkX Graph Risk Analytics",
      "Automated Financial Reconciliation",
      "React + Python Dashboards",
    ],
    badge: "ML & Data",
  },
  {
    icon: FiZap,
    title: "CRM & MarTech Integrations",
    color: "#22d3ee",
    tagline: "Zero manual lead entry across your stack",
    description:
      "Seamless wiring between websites, ad platforms, analytics, and Zoho CRM so every lead is captured, tagged by UTM source, and routed for immediate follow-up.",
    deliverables: [
      "Zoho CRM Automated Sync",
      "UTM & Event Attribution",
      "Form → Webhook → CRM Routing",
      "Instant Follow-Up Triggers",
      "Pipeline KPI Telemetry",
    ],
    badge: "Growth & MarTech",
  },
  {
    icon: FiLayers,
    title: "AI-Scaled Content & Social Systems",
    color: "#38bdf8",
    tagline: "Posts, carousels & scripts at scale",
    description:
      "Strategic content production pipelines combining Figma design systems, AI-assisted scripting, and social media workflows for fintech and tech communities.",
    deliverables: [
      "Carousels & Social Campaigns",
      "Video & Reel Scripts",
      "Figma Component Kits",
      "Brand & UI Motion Assets",
      "Channel Growth Playbooks",
    ],
    badge: "Client Websites",
  },
];

export default function ServicesGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: "#03080a" }}
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p
            className="text-[#22d3ee] text-sm tracking-[0.3em] uppercase font-medium mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Capabilities
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Engineering &amp;{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Growth Services
            </span>
          </h2>
          <p className="text-[#A0A0A0] mt-4 max-w-lg mx-auto text-sm">
            Production code, automated funnels, and AI workflows built to drive measurable results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(
            ({ icon: Icon, title, color, tagline, description, deliverables, badge }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex flex-col rounded-2xl border overflow-hidden transition-all duration-500"
                style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = color + "45";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 20px 60px ${color}12`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="p-6 border-b flex flex-col items-center text-center"
                  style={{ borderColor: "#1a1a1a" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: color + "15", color }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3
                    className="text-white font-bold text-base mb-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {title}
                  </h3>
                  <p style={{ color, fontSize: "0.75rem" }}>{tagline}</p>
                </div>

                <div className="p-6 flex-1 flex flex-col items-center text-center">
                  <p className="text-[#A0A0A0] text-sm leading-relaxed mb-5">
                    {description}
                  </p>
                  <ul className="space-y-2 w-full">
                    {deliverables.map((item) => (
                      <li key={item} className="flex items-center justify-center gap-2">
                        <span
                          className="w-1 h-1 rounded-full flex-shrink-0"
                          style={{ background: color }}
                        />
                        <span className="text-[#777777] text-xs">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="px-6 py-4 flex items-center justify-between border-t"
                  style={{ borderColor: "#1a1a1a" }}
                >
                  <Link
                    href={`/projects?category=${encodeURIComponent(badge)}`}
                    className="text-[11px] font-medium hover:underline"
                    style={{ color }}
                  >
                    See Work
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(title)}`}
                    className="flex items-center gap-1.5 text-xs font-semibold transition-colors duration-300 text-[#999] hover:text-white"
                  >
                    Discuss Scope
                    <FiArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
