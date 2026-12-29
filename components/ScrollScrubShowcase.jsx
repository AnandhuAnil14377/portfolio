"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { FiArrowDown, FiFilm, FiSliders } from "react-icons/fi";

const TOTAL_FRAMES = 240;

const SEQUENCES = {
  seq01: {
    id: "seq01",
    code: "01 // CYBER NLE TIMELINE",
    pill: "SEQ 01 · TIMELINE",
    folder: "/animations/seq01",
    accent: "#22d3ee",
    beats: [
      {
        range: [0, 0.34],
        tag: "ACT 01 // TIMELINE ENGAGED",
        title: "Every Cut Engineered Like Code",
        desc: "Precision NLE keyframes, beat-synced pacing, and shader telemetry aligned frame by frame.",
      },
      {
        range: [0.34, 0.68],
        tag: "ACT 02 // CORE SYNTHESIS",
        title: "Where AI Logic Meets Visual Motion",
        desc: "Scroll scrubs the playhead across Bezier motion curves as systems assemble in real time.",
      },
      {
        range: [0.68, 1.01],
        tag: "ACT 03 // RENDER LOCK",
        title: "Built for Attention & Conversion",
        desc: "Sub-second engineering paired with cinema-grade post-production scaled past 300K/mo.",
      },
    ],
  },
  seq02: {
    id: "seq02",
    code: "02 // GLASS PORTFOLIO STAGE",
    pill: "SEQ 02 · GLASS STAGE",
    folder: "/animations/seq02",
    accent: "#f59e0b",
    beats: [
      {
        range: [0, 0.34],
        tag: "ACT 01 // DEPTH MATRIX",
        title: "Tactile Surfaces in 3D Space",
        desc: "Frosted glass case-study cards orbiting alongside wireframe primitives.",
      },
      {
        range: [0.34, 0.68],
        tag: "ACT 02 // SELECTED WORKS",
        title: "Full-Stack Products & Brand Reels",
        desc: "Scrub through layered case studies spanning RAG AI, SHAP ML, and commercial motion.",
      },
      {
        range: [0.68, 1.01],
        tag: "ACT 03 // CREATIVE PORTFOLIO",
        title: "Interactive Systems. Real Metrics.",
        desc: "Explore the live builds, GitHub repositories, and production deliverables below.",
      },
    ],
  },
};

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

export default function ScrollScrubShowcase({
  initialSequence = "seq01",
  sectionId = "scroll-showcase",
  nextSectionId = "command-center",
  allowSwitch = true,
}) {
  const outerRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef({});
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastUiRef = useRef({ frame: 1, pct: 0 });

  const [seqId, setSeqId] = useState(initialSequence);
  const [frameNum, setFrameNum] = useState(1);
  const [scrubPct, setScrubPct] = useState(0);

  const sequence = SEQUENCES[seqId] || SEQUENCES.seq01;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const renderAtProgress = useCallback(
    (progress, activeSeqId) => {
      const canvas = canvasRef.current;
      const pool = framesRef.current[activeSeqId];
      if (!canvas || !pool) return;

      const exact = progress * (TOTAL_FRAMES - 1) + 1;
      const idxA = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(exact)));
      const idxB = Math.max(1, Math.min(TOTAL_FRAMES, Math.ceil(exact)));
      const blendAlpha = exact - idxA;

      const imgA = resolveNearestLoaded(pool, idxA);
      const imgB = idxB !== idxA ? resolveNearestLoaded(pool, idxB) : null;
      if (!imgA) return;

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

      if (canvasRatio >= 1.15) {
        if (canvasRatio > imgRatio) {
          drawW = targetW;
          drawH = targetW / imgRatio;
          offsetY = (targetH - drawH) / 2;
        } else {
          drawH = targetH;
          drawW = targetH * imgRatio;
          offsetX = (targetW - drawW) / 2;
        }
      } else {
        if (canvasRatio > imgRatio) {
          drawH = targetH;
          drawW = targetH * imgRatio;
          offsetX = (targetW - drawW) / 2;
        } else {
          drawW = targetW;
          drawH = targetW / imgRatio;
          offsetY = (targetH - drawH) / 2;
        }
      }

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.globalAlpha = 1;
      ctx.drawImage(imgA, offsetX, offsetY, drawW, drawH);

      if (imgB && imgB !== imgA && blendAlpha > 0.03) {
        ctx.globalAlpha = blendAlpha;
        ctx.drawImage(imgB, offsetX, offsetY, drawW, drawH);
        ctx.globalAlpha = 1;
      }
    },
    []
  );

  useEffect(() => {
    const seq = SEQUENCES[seqId];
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
    sequence.beats.find(
      (b) => scrubPct / 100 >= b.range[0] && scrubPct / 100 <= b.range[1]
    ) || sequence.beats[0];

  const scrollPast = () => {
    document.getElementById(nextSectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id={sectionId}
      ref={outerRef}
      className="relative h-[220vh] md:h-[260vh]"
      style={{ background: "#03080a" }}
    >
      <div className="sticky top-0 h-[100svh] md:h-screen w-full overflow-hidden flex flex-col justify-between bg-[#03080a]">
        <canvas
          ref={canvasRef}
          aria-label={`${sequence.code} showcase sequence`}
          className="absolute inset-0 h-full w-full pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(3,8,10,0.92) 0%, rgba(3,8,10,0.18) 22%, rgba(3,8,10,0.12) 72%, rgba(3,8,10,0.95) 100%)",
          }}
        />

        {/* Clean Top HUD Strip (no STOP-SCROLL prefix) */}
        <div className="site-container relative z-10 pt-20 sm:pt-24 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-[#050d12]/85 px-3.5 py-1.5 backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ background: sequence.accent }}
            />
            <span className="font-mono-hud text-[11px] tracking-[0.18em] text-cyan-200 uppercase">
              {sequence.code}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {allowSwitch &&
              Object.values(SEQUENCES).map((item) => {
                const selected = item.id === seqId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSeqId(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-hud text-[10px] tracking-wider transition-all backdrop-blur-md ${
                      selected
                        ? "border-cyan-400 bg-cyan-400/20 text-white"
                        : "border-white/15 bg-[#050d12]/75 text-slate-400 hover:text-cyan-200"
                    }`}
                  >
                    <FiFilm size={11} />
                    {item.pill}
                  </button>
                );
              })}

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050d12]/85 px-3 py-1.5 font-mono-hud text-[10px] text-slate-300 backdrop-blur-md">
              <FiSliders size={11} className="text-cyan-400" />
              <span>
                FRAME {String(frameNum).padStart(3, "0")} / {TOTAL_FRAMES}
              </span>
            </div>
          </div>
        </div>

        <div className="site-container relative z-10 pb-6 sm:pb-8">
          <div className="mx-auto max-w-3xl rounded-2xl border border-cyan-400/25 bg-[#040b0e]/85 p-4 sm:p-5 backdrop-blur-md shadow-[0_14px_45px_rgba(3,8,10,0.9)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <span
                className="font-mono-hud text-[10px] tracking-[0.2em] uppercase"
                style={{ color: sequence.accent }}
              >
                {activeBeat.tag}
              </span>

              <button
                type="button"
                onClick={scrollPast}
                className="inline-flex items-center gap-1 font-mono-hud text-[10px] tracking-[0.14em] text-slate-300 uppercase hover:text-cyan-300 transition-colors"
              >
                Continue ↓ <FiArrowDown size={11} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-6">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                  {activeBeat.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-300/90 max-w-xl">
                  {activeBeat.desc}
                </p>
              </div>
              <span className="font-mono-hud text-sm sm:text-base font-bold text-cyan-300 tabular-nums flex-shrink-0">
                {String(scrubPct).padStart(2, "0")}%
              </span>
            </div>

            <div className="mt-3.5 relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                style={{
                  width: progressWidth,
                  background: `linear-gradient(90deg, ${sequence.accent}, #a78bfa)`,
                }}
                className="h-full rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
