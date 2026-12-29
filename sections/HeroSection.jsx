"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  FiArrowRight,
  FiArrowDown,
  FiFilm,
  FiGithub,
  FiSliders,
} from "react-icons/fi";
import { SITE_CONFIG, GITHUB_REPOS_URL } from "@/data/portfolioData";
import { KeyframeDiamond } from "@/components/TechEditingSymbols";
import { RealBrandLogo, getToolMeta } from "@/components/RealTechLogos";

const TOTAL_FRAMES = 240;

const HERO_LOGO_ONLY_STACK = [
  { name: "Next.js", target: "command-center" },
  { name: "React.js", target: "command-center" },
  { name: "Python", target: "command-center" },
  { name: "OpenAI API", target: "studio" },
  { name: "n8n", target: "studio" },
  { name: "FastAPI", target: "projects" },
  { name: "Premiere Pro", target: "studio" },
  { name: "After Effects", target: "studio" },
  { name: "CapCut", target: "studio" },
  { name: "VN", target: "studio" },
  { name: "DaVinci Resolve", target: "studio" },
  { name: "Affinity", target: "studio" },
  { name: "Canva", target: "studio" },
];

const HERO_SEQUENCES = {
  seq01: {
    id: "seq01",
    pill: "01 // CYBER TIMELINE",
    folder: "/animations/seq01",
    accent: "#22d3ee",
  },
  seq02: {
    id: "seq02",
    pill: "02 // GLASS STAGE",
    folder: "/animations/seq02",
    accent: "#a78bfa",
  },
};

const HERO_BEATS = [
  {
    range: [0, 0.34],
    tag: "ACT 01 // TIMELINE ENGAGED",
    caption: "Precision cuts, motion keyframing & autonomous AI pipelines.",
  },
  {
    range: [0.34, 0.68],
    tag: "ACT 02 // CORE SYNTHESIS",
    caption: "Scrolling drives the NLE playhead as the holographic core assembles.",
  },
  {
    range: [0.68, 1.01],
    tag: "ACT 03 // RENDER LOCK",
    caption: "Ready to enter the 3D Systems Command Center.",
  },
];

const ROLES = [
  "TECH BUILDER & VIDEO EDITOR",
  "AI GROWTH & AUTOMATION ENG",
  "MOTION, REELS & FULL-STACK",
];

function getFrameUrl(folder, index1Based) {
  const idx = Math.max(1, Math.min(TOTAL_FRAMES, index1Based));
  return `${folder}/frame_${String(idx).padStart(3, "0")}.jpg`;
}

function resolveNearestLoaded(pool, targetIdx) {
  const direct = pool?.[targetIdx - 1];
  if (direct && direct.complete && direct.naturalWidth > 0) return direct;
  let bestDist = Infinity;
  let bestImg = null;
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const candidate = pool?.[i];
    if (candidate && candidate.complete && candidate.naturalWidth > 0) {
      const dist = Math.abs(i + 1 - targetIdx);
      if (dist < bestDist) {
        bestDist = dist;
        bestImg = candidate;
      }
    }
  }
  return bestImg;
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const mobileCanvasRef = useRef(null);
  const framesRef = useRef({});
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastUiRef = useRef({ frame: 1, pct: 0 });

  const [seqId, setSeqId] = useState("seq01");
  const [roleIdx, setRoleIdx] = useState(0);
  const [frameNum, setFrameNum] = useState(1);
  const [scrubPct, setScrubPct] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  const sequence = HERO_SEQUENCES[seqId] || HERO_SEQUENCES.seq01;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    const id = setTimeout(update, 0);
    mq.addEventListener("change", update);
    const roleTimer = setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => {
      clearTimeout(id);
      mq.removeEventListener("change", update);
      clearInterval(roleTimer);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  const heroCopyOpacity = useTransform(smoothProgress, [0, 0.24, 0.38], [1, 0.88, 0]);
  const heroCopyY = useTransform(smoothProgress, [0, 0.38], [0, -52]);
  const beatOpacity = useTransform(smoothProgress, [0.22, 0.38, 0.96], [0, 1, 1]);
  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const paintBlended = useCallback((canvas, imgA, imgB, alpha) => {
    if (!canvas || !imgA || !imgA.complete || imgA.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const imgRatio = imgA.naturalWidth / imgA.naturalHeight;
    const canvasRatio = targetW / targetH;
    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawW = targetW;
      drawH = targetW / imgRatio;
      offsetY = (targetH - drawH) / 2;
    } else {
      drawH = targetH;
      drawW = targetH * imgRatio;
      offsetX = (targetW - drawW) / 2;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.globalAlpha = 1;
    ctx.drawImage(imgA, offsetX, offsetY, drawW, drawH);

    if (imgB && imgB !== imgA && alpha > 0.03 && imgB.complete && imgB.naturalWidth > 0) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(imgB, offsetX, offsetY, drawW, drawH);
      ctx.globalAlpha = 1;
    }
  }, []);

  const renderAtProgress = useCallback(
    (progress, activeSeqId) => {
      const pool = framesRef.current[activeSeqId];
      if (!pool) return;

      const exact = progress * (TOTAL_FRAMES - 1) + 1;
      const idxA = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(exact)));
      const idxB = Math.max(1, Math.min(TOTAL_FRAMES, Math.ceil(exact)));
      const blendAlpha = exact - idxA;

      const imgA = resolveNearestLoaded(pool, idxA);
      const imgB = idxB !== idxA ? resolveNearestLoaded(pool, idxB) : null;

      paintBlended(canvasRef.current, imgA, imgB, blendAlpha);
      paintBlended(mobileCanvasRef.current, imgA, imgB, blendAlpha);
    },
    [paintBlended]
  );

  // Preload 24fps frames (keyframes first) + continuous 60fps lerp RAF loop
  useEffect(() => {
    const seq = HERO_SEQUENCES[seqId];
    if (!seq) return;

    if (!framesRef.current[seqId]) {
      framesRef.current[seqId] = new Array(TOTAL_FRAMES);
    }
    const pool = framesRef.current[seqId];

    const keyIndices = [1, 30, 60, 90, 120, 150, 180, 210, 240];
    const order = [
      ...keyIndices,
      ...Array.from({ length: TOTAL_FRAMES }, (_, i) => i + 1).filter(
        (n) => !keyIndices.includes(n)
      ),
    ];

    let cancelled = false;
    order.forEach((n) => {
      if (pool[n - 1]) return;
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameUrl(seq.folder, n);
      img.onload = () => {
        if (!cancelled && n === 1) {
          renderAtProgress(smoothProgressRef.current, seqId);
        }
      };
      pool[n - 1] = img;
    });

    let rafId = 0;
    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0004) {
        const next = current + diff * 0.16;
        smoothProgressRef.current = next;
        renderAtProgress(next, seqId);

        const nextFrame = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(next * (TOTAL_FRAMES - 1)) + 1));
        const nextPct = Math.round(next * 100);
        if (nextFrame !== lastUiRef.current.frame || nextPct !== lastUiRef.current.pct) {
          lastUiRef.current = { frame: nextFrame, pct: nextPct };
          setFrameNum(nextFrame);
          setScrubPct(nextPct);
        }
      } else {
        renderAtProgress(current, seqId);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const onResize = () => renderAtProgress(smoothProgressRef.current, seqId);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [seqId, renderAtProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetProgressRef.current = Math.min(1, Math.max(0, latest));
  });

  const activeBeat =
    HERO_BEATS.find(
      (b) => scrubPct / 100 >= b.range[0] && scrubPct / 100 <= b.range[1]
    ) || HERO_BEATS[0];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative lg:h-[250vh]"
      style={{ background: "#03080a" }}
    >
      {/* Sticky Fullscreen Viewport on Desktop; responsive natural stack on Mobile & Tablet */}
      <div className="relative lg:sticky lg:top-0 min-h-[100svh] lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-20 pb-12 lg:py-0 bg-[#03080a]">
        {/* Fullscreen Scroll-Scrubbed Video Frame Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Hero interactive timeline animation"
          className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Editorial Contrast Scrim */}
        <motion.div
          aria-hidden="true"
          style={isDesktop ? { opacity: heroCopyOpacity } : undefined}
          className="hidden lg:block pointer-events-none absolute inset-0 z-[1]"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(3,8,10,0.92) 0%, rgba(3,8,10,0.72) 44%, rgba(3,8,10,0.18) 85%, rgba(3,8,10,0.45) 100%)",
            }}
          />
        </motion.div>

        {/* Top/Bottom Soft Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "linear-gradient(180deg, rgba(3,8,10,0.82) 0%, transparent 18%, transparent 78%, rgba(3,8,10,0.94) 100%)",
          }}
        />

        {/* Top-Right Clean Sequence Switcher & Frame Counter (removed STOP-SCROLL text label) */}
        <div className="hidden lg:flex items-center justify-end gap-2 absolute top-16 xl:top-20 left-0 right-0 z-20 site-container pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-2">
            {Object.values(HERO_SEQUENCES).map((item) => {
              const selected = item.id === seqId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeqId(item.id)}
                  className={`rounded-full border px-3 py-1 font-mono-hud text-[10px] tracking-wider transition-all backdrop-blur-md ${
                    selected
                      ? "border-cyan-400 bg-cyan-400/20 text-white"
                      : "border-white/15 bg-[#050d12]/75 text-slate-400 hover:text-cyan-200"
                  }`}
                >
                  {item.pill}
                </button>
              );
            })}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050d12]/85 px-3 py-1 font-mono-hud text-[10px] text-slate-300 backdrop-blur-md">
              <FiSliders size={11} className="text-cyan-400" />
              {String(frameNum).padStart(3, "0")} / {TOTAL_FRAMES}
            </span>
          </div>
        </div>

        {/* Hero Copy & Logo-Only Dock */}
        <div className="site-container relative z-10 pointer-events-none">
          <motion.div
            style={isDesktop ? { opacity: heroCopyOpacity, y: heroCopyY } : undefined}
            className="max-w-xl md:max-w-2xl lg:max-w-xl space-y-4 xl:space-y-5 pointer-events-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-[11px] font-mono-hud uppercase"
              style={{
                background: "rgba(34, 211, 238, 0.08)",
                borderColor: "rgba(34, 211, 238, 0.3)",
                color: "#67e8f9",
              }}
            >
              <KeyframeDiamond color="#a78bfa" size={7} />
              <span>
                {ROLES[roleIdx]} · {SITE_CONFIG.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[4rem] font-extrabold uppercase tracking-tight leading-[0.98] text-white"
            >
              CREATIVE TECH
              <span className="block gradient-text">&amp; VIDEO EDITOR</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed"
            >
              I&apos;m <span className="text-white font-medium">Anandhu Anil</span> — building
              autonomous <span className="text-cyan-300">AI agents, Next.js apps &amp; ML systems</span>{" "}
              while cutting high-retention{" "}
              <span className="text-violet-300">Premiere, CapCut &amp; After Effects</span> reels at 300K/mo reach.
            </motion.p>

            {/* Logo-Only Interactive Cyber Stack Dock */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="space-y-2.5"
            >
              <div className="relative h-[2px] max-w-sm overflow-hidden rounded-full bg-cyan-500/15">
                <motion.div
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-violet-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {HERO_LOGO_ONLY_STACK.map((tool, i) => {
                  const meta = getToolMeta(tool.name);
                  return (
                    <motion.button
                      key={tool.name}
                      type="button"
                      onClick={() => scrollTo(tool.target)}
                      aria-label={tool.name}
                      title={tool.name}
                      animate={{ y: [0, -3.5, 0] }}
                      transition={{
                        y: {
                          duration: 3.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.14,
                        },
                      }}
                      whileHover={{ y: -6, scale: 1.15 }}
                      whileTap={{ scale: 0.94 }}
                      className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#071116]/90 backdrop-blur-sm transition-colors duration-200 hover:border-cyan-400/70"
                    >
                      <span
                        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{
                          boxShadow: `inset 0 0 12px ${meta.color}38, 0 0 18px ${meta.color}28`,
                        }}
                      />
                      <RealBrandLogo name={tool.name} size={18} />
                      <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-cyan-400/30 bg-[#040a0e]/95 px-2 py-0.5 font-mono-hud text-[9px] text-cyan-200 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        {tool.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Clean CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo("command-center")}
                className="group inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-105 glow-cyan"
                style={{ background: "#22d3ee", color: "#03080a" }}
              >
                Launch Command Center
                <FiArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <Link
                href="/reels"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold border border-violet-400/35 bg-violet-500/10 text-violet-200 transition-colors hover:border-violet-300"
              >
                <FiFilm size={14} />
                Editing Reels
              </Link>

              <a
                href={GITHUB_REPOS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold border border-cyan-400/30 bg-[#071116]/80 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <FiGithub size={14} />
                GitHub Repos
              </a>
            </motion.div>

            {/* Mobile & Tablet 16:9 Canvas Preview Card */}
            <div className="lg:hidden mt-6 rounded-2xl overflow-hidden border border-cyan-400/25 bg-black">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-white/10 bg-[#050d12] font-mono-hud text-[10px]">
                <div className="flex items-center gap-1.5">
                  {Object.values(HERO_SEQUENCES).map((item) => {
                    const selected = item.id === seqId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSeqId(item.id)}
                        className={`rounded-full px-2.5 py-0.5 border transition-colors ${
                          selected
                            ? "border-cyan-400 bg-cyan-400/20 text-white"
                            : "border-white/10 text-slate-400"
                        }`}
                      >
                        {item.pill}
                      </button>
                    );
                  })}
                </div>
                <span className="text-cyan-300">
                  {String(frameNum).padStart(3, "0")}/{TOTAL_FRAMES}
                </span>
              </div>
              <div className="relative aspect-video w-full">
                <canvas
                  ref={mobileCanvasRef}
                  aria-label="Mobile and tablet timeline preview"
                  className="h-full w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Interactive NLE Scrub Rail (Desktop & Laptop) */}
        <div className="hidden lg:block absolute bottom-3 xl:bottom-5 left-0 right-0 z-20 site-container">
          <div className="mx-auto max-w-3xl rounded-2xl border border-cyan-400/20 bg-[#040a0e]/85 px-5 py-2.5 xl:py-3.5 backdrop-blur-md shadow-[0_14px_40px_rgba(3,8,10,0.9)]">
            <motion.div
              style={{ opacity: beatOpacity }}
              className="flex items-center justify-between gap-4 mb-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="font-mono-hud text-[10px] tracking-[0.2em] uppercase"
                  style={{ color: sequence.accent }}
                >
                  {activeBeat.tag}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-slate-300">{activeBeat.caption}</span>
              </div>

              <span className="font-mono-hud text-xs font-bold text-cyan-300 tabular-nums">
                {String(scrubPct).padStart(2, "0")}%
              </span>
            </motion.div>

            <div className="flex items-center gap-4">
              <span className="font-mono-hud text-[10px] tracking-[0.14em] text-slate-400 uppercase whitespace-nowrap">
                Scroll to scrub hero
              </span>

              <div className="relative h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  style={{
                    width: progressWidth,
                    background: `linear-gradient(90deg, ${sequence.accent}, #a78bfa)`,
                  }}
                  className="h-full rounded-full"
                />
              </div>

              <button
                type="button"
                onClick={() => scrollTo("command-center")}
                className="inline-flex items-center gap-1 font-mono-hud text-[10px] tracking-[0.14em] text-slate-300 uppercase hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                Skip <FiArrowDown size={11} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
