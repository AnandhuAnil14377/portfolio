"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiFilm,
  FiScissors,
  FiSliders,
  FiPlay,
  FiPause,
  FiArrowUpRight,
  FiZap,
} from "react-icons/fi";
import { RealBrandLogo, getToolMeta } from "@/components/RealTechLogos";

const EDITING_SUITES = [
  {
    name: "Premiere Pro",
    tag: "Long-Form & Ad Cuts",
    exportSpec: "4K 60FPS · H.264 / ProRes",
    deliverable:
      "Structured narrative timelines, voiceover pacing, and conversion-focused ad reels (Range Rover PPF & Ramdev Car Crafters).",
    presetFilter: "saturate(1.08) contrast(1.04)",
    video: "/portfolio-videos/range-rover-ppf-cinematic.mp4",
  },
  {
    name: "CapCut",
    tag: "High-Retention Reels",
    exportSpec: "1080×1920 · 60FPS Vertical",
    deliverable:
      "Fast-paced kinetic captions, pattern-interrupt zoom cuts, and sound-effect layering engineered for Reels & Shorts.",
    presetFilter: "contrast(1.06) saturate(1.12)",
    video: "/portfolio-videos/verna-reel.mp4",
  },
  {
    name: "VN",
    tag: "Beat-Sync Speed Ramps",
    exportSpec: "60FPS · Bezier Curve Ramps",
    deliverable:
      "Precision audio-beat timeline markers, speed-ramped product B-roll, and crisp LUT transitions on desktop & mobile.",
    presetFilter: "saturate(1.14) hue-rotate(-4deg)",
    video: "/portfolio-videos/social-crafty-day01.mp4",
  },
  {
    name: "After Effects",
    tag: "HUD & Keyframe Motion",
    exportSpec: "60FPS · Alpha Motion Overlays",
    deliverable:
      "UI callouts, tracked text graphics, custom ease-in/out graphs, and 2D motion explainer reveals.",
    presetFilter: "contrast(1.08) saturate(1.06)",
    video: "/portfolio-videos/introducing-teaser.mp4",
  },
  {
    name: "DaVinci Resolve",
    tag: "Color Grading & Nodes",
    exportSpec: "Rec.709 · Custom Teal/Cyan LUT",
    deliverable:
      "Node-based color balancing, skin-tone isolation, film halation, and matching multi-cam lighting environments.",
    presetFilter: "contrast(1.1) brightness(0.98) saturate(1.05)",
    video: "/portfolio-videos/rami-brothers-story-v2.mp4",
  },
  {
    name: "Affinity",
    tag: "Vector & Photo Design",
    exportSpec: "Layered Vectors · RAW Retouch",
    deliverable:
      "Custom thumbnails, luxury watch product visuals, vector UI icons, and high-DPI brand assets for campaigns.",
    presetFilter: "saturate(1.08) contrast(1.04)",
    video: "/portfolio-videos/reel-2132.mp4",
  },
  {
    name: "Canva",
    tag: "Social Systems & Carousels",
    exportSpec: "1080×1350 · Brand Kit Systems",
    deliverable:
      "Modular carousel templates, creator-led anchor formats, and rapid Meta Ads creative variations.",
    presetFilter: "saturate(1.06) contrast(1.03)",
    video: "/portfolio-videos/social-crafty-anchor.mp4",
  },
];

const CUT_MARKERS = [
  { pct: 16, label: "00:08 Hook" },
  { pct: 48, label: "00:22 Beat Cut" },
  { pct: 82, label: "00:39 CTA Lock" },
];

const WAVE_BARS = [28, 60, 44, 86, 54, 92, 38, 76, 62, 88, 46, 72, 90, 50, 74, 40];

export default function AboutEditingStudio() {
  const [activeSuiteIdx, setActiveSuiteIdx] = useState(0);
  const [aspectMode, setAspectMode] = useState("16:9"); // "16:9" | "9:16"
  const [scrub, setScrub] = useState(48);
  const [isPlaying, setIsPlaying] = useState(true);

  const suite = EDITING_SUITES[activeSuiteIdx];
  const suiteMeta = getToolMeta(suite.name);

  return (
    <section
      id="editing-studio"
      className="section-padding border-b border-cyan-500/15 bg-[#04090c]"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono-hud text-xs tracking-[0.22em] text-violet-300 uppercase mb-2">
              03 // VIDEO EDITING &amp; CREATIVE DESIGN SUITE
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Post-Production, Reels &amp;{" "}
              <span className="gradient-text">Visual Craft</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Select any editing or design app below — Premiere Pro, CapCut, VN, After Effects, DaVinci Resolve, Affinity, or Canva — to inspect its production workflow.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/reels"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-2 font-mono-hud text-xs text-violet-200 transition-colors hover:border-violet-300"
            >
              <FiFilm className="h-3.5 w-3.5" />
              Watch Reels <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/motion"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 font-mono-hud text-xs text-cyan-200 transition-colors hover:border-cyan-400"
            >
              Motion Studio <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Editing Monitor & Keyframe Scrubber */}
          <div className="lg:col-span-6 rounded-2xl border border-cyan-400/20 bg-[#071116]/95 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FiScissors className="h-4 w-4 text-violet-400" />
                <span className="font-mono-hud text-xs tracking-[0.16em] text-cyan-300 uppercase">
                  NLE SEQUENCE // {suite.name}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {["16:9", "9:16"].map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectMode(ratio)}
                    className={`rounded-md px-2.5 py-1 font-mono-hud text-[10px] border transition-colors ${
                      aspectMode === ratio
                        ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                        : "border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause edit preview" : "Play edit preview"}
                  className="ml-1 inline-flex items-center gap-1 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-mono-hud text-[10px] text-cyan-200"
                >
                  {isPlaying ? <FiPause size={11} /> : <FiPlay size={11} />}
                  {isPlaying ? "PLAY" : "PAUSE"}
                </button>
              </div>
            </div>

            {/* Video Monitor Stage */}
            <div className="flex items-center justify-center rounded-xl border border-white/10 bg-[#030709] p-3 min-h-[240px]">
              <div
                className={`relative overflow-hidden rounded-lg border border-cyan-400/30 bg-black transition-all duration-300 ${
                  aspectMode === "9:16" ? "w-40 aspect-[9/16]" : "w-full aspect-[16/9]"
                }`}
              >
                <video
                  key={suite.name}
                  src={suite.video}
                  autoPlay={isPlaying}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain bg-black transition-all duration-300"
                  style={{ filter: suite.presetFilter }}
                />
                <div className="pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1.5 rounded bg-black/75 px-2 py-1 font-mono-hud text-[10px] text-white border border-white/15">
                  <RealBrandLogo name={suite.name} size={12} />
                  <span>{suite.tag}</span>
                </div>
              </div>
            </div>

            {/* Timeline Waveform + Clickable Cut Keyframes */}
            <div className="rounded-xl border border-cyan-400/20 bg-[#040a0e] p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-hud text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <FiSliders size={11} /> TIMECODE 00:{String(Math.floor(scrub * 0.48)).padStart(2, "0")}:12
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CUT_MARKERS.map((m) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => setScrub(m.pct)}
                      className={`rounded px-2 py-0.5 text-[10px] border transition-colors ${
                        Math.abs(scrub - m.pct) < 6
                          ? "border-violet-400 bg-violet-500/20 text-violet-200"
                          : "border-white/10 text-slate-400 hover:text-cyan-300"
                      }`}
                    >
                      ◆ {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex h-9 items-center gap-1 rounded-lg bg-[#071116] px-1.5 overflow-hidden">
                {WAVE_BARS.map((h, i) => {
                  const pct = (i / WAVE_BARS.length) * 100;
                  return (
                    <span
                      key={i}
                      className="flex-1 rounded-full transition-colors"
                      style={{
                        height: `${h}%`,
                        background:
                          pct <= scrub ? suiteMeta.color : "rgba(148,163,184,0.25)",
                      }}
                    />
                  );
                })}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_#fff]"
                  style={{ left: `${scrub}%` }}
                />
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={scrub}
                onChange={(e) => setScrub(Number(e.target.value))}
                aria-label="Edit sequence timeline scrubber"
                className="w-full accent-cyan-400"
              />
            </div>
          </div>

          {/* Right: 7 Interactive Editing & Design Suite Logos + Breakdown */}
          <div className="lg:col-span-6 rounded-2xl border border-cyan-400/20 bg-[#071116]/95 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono-hud text-xs tracking-[0.16em] text-cyan-300 uppercase">
                  CREATIVE PIPELINE // 7 PRODUCTION TOOLS
                </span>
                <span className="font-mono-hud text-[10px] text-slate-400">
                  SELECT APP TO INSPECT
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {EDITING_SUITES.map((item, idx) => {
                  const meta = getToolMeta(item.name);
                  const active = idx === activeSuiteIdx;
                  return (
                    <motion.button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveSuiteIdx(idx)}
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all"
                      style={{
                        background: active ? `${meta.color}18` : "#040a0e",
                        borderColor: active
                          ? `${meta.color}88`
                          : "rgba(255,255,255,0.1)",
                        boxShadow: active ? `0 8px 24px ${meta.color}22` : "none",
                      }}
                    >
                      <RealBrandLogo name={item.name} size={24} />
                      <span className="text-xs font-semibold text-white">
                        {item.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Active Suite Details Panel */}
            <div className="rounded-xl border border-cyan-400/25 bg-[#040a0e] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: `${suiteMeta.color}55`,
                      background: `${suiteMeta.color}15`,
                    }}
                  >
                    <RealBrandLogo name={suite.name} size={22} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {suite.name}
                    </h3>
                    <p
                      className="font-mono-hud text-[11px]"
                      style={{ color: suiteMeta.color }}
                    >
                      {suite.tag}
                    </p>
                  </div>
                </div>

                <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-hud text-[10px] text-slate-300">
                  {suite.exportSpec}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                {suite.deliverable}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 font-mono-hud text-[11px] text-cyan-300">
                <FiZap className="h-3.5 w-3.5" />
                <span>
                  Paired with n8n + Claude script workflows to ship high-converting reels &amp; carousels at 300K/mo reach.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
