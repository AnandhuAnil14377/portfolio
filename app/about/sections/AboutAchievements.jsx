"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiGlobe,
  FiCopy,
  FiCheck,
  FiMail,
  FiPhone,
  FiAward,
  FiShield,
} from "react-icons/fi";
import { SITE_CONFIG } from "@/data/portfolioData";

const LANGUAGE_TELEMETRY = [
  { name: "English", level: "Professional Fluency", score: 98 },
  { name: "Hindi", level: "Native / Fluent", score: 98 },
  { name: "Gujarati", level: "Conversational / Fluent", score: 92 },
  { name: "Malayalam", level: "Native Heritage", score: 96 },
];

export default function AboutAchievements() {
  const [copiedField, setCopiedField] = useState(null);

  const email = SITE_CONFIG?.email || "anandhuanil14377@gmail.com";
  const phone = SITE_CONFIG?.phone || "+91 99043 59132";

  const copyText = (field, value) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section
      id="languages"
      className="section-padding border-b border-cyan-500/15 bg-[#04090c]"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left: Multilingual Comms Telemetry */}
          <div className="lg:col-span-7 rounded-2xl border border-cyan-400/20 bg-[#071116]/90 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <FiGlobe className="h-4 w-4 text-cyan-400" />
                <span className="font-mono-hud text-xs tracking-[0.16em] text-cyan-300 uppercase">
                  05 // COMMUNICATION CHANNELS
                </span>
              </div>
              <span className="font-mono-hud text-[10px] text-emerald-300">
                4 LANGUAGES VERIFIED
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-white">
              Multilingual Collaboration
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Seamless cross-functional communication across engineering teams, founders, and regional markets in India &amp; globally.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {LANGUAGE_TELEMETRY.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-white/10 bg-[#040a0e] p-4"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold text-white">
                      {lang.name}
                    </span>
                    <span className="font-mono-hud text-xs text-cyan-300">
                      {lang.score}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mb-2">{lang.level}</div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400"
                      style={{ width: `${lang.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Direct Verification Credentials */}
          <div className="lg:col-span-5 rounded-2xl border border-cyan-400/20 bg-[#071116]/90 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                <FiShield className="h-4 w-4 text-cyan-400" />
                <span className="font-mono-hud text-xs tracking-[0.16em] text-cyan-300 uppercase">
                  DIRECT CREDENTIALS
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                Instant Handshake
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Copy direct contact channels or jump below to send a structured collaboration brief.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-400/20 bg-[#040a0e] px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <FiMail className="h-4 w-4 flex-shrink-0 text-cyan-400" />
                    <span className="truncate font-mono-hud text-xs text-slate-200">
                      {email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("email", email)}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-hud text-[10px] text-cyan-300 hover:border-cyan-400/50"
                  >
                    {copiedField === "email" ? (
                      <>
                        <FiCheck className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <FiCopy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-400/20 bg-[#040a0e] px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <FiPhone className="h-4 w-4 flex-shrink-0 text-cyan-400" />
                    <span className="truncate font-mono-hud text-xs text-slate-200">
                      {phone}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("phone", phone)}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-hud text-[10px] text-cyan-300 hover:border-cyan-400/50"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <FiCheck className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <FiCopy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl border border-cyan-400/15 bg-cyan-500/[0.06] px-4 py-3 text-xs text-cyan-200">
              <FiAward className="h-4 w-4 flex-shrink-0 text-cyan-400" />
              <span>
                Based in Ahmedabad, Gujarat (IST) · Available for AI Growth, Automation &amp; Full-Stack roles.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
