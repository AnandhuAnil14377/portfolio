"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const C_GREEN = "#22d3ee";
const C_RED   = "#f0f9ff";
const TRAIL   = 10;

/* Pre-build burst directions once */
const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function Cursor() {
  const [visible,  setVisible]  = useState(false);
  const [hover,    setHover]    = useState("default"); // "default" | "link" | "text"
  const [clicks,   setClicks]   = useState([]);
  const [isTouch,  setIsTouch]  = useState(true);

  /* Raw mouse position */
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);

  /* Dot — near-instant */
  const dotX = useSpring(mx, { stiffness: 2000, damping: 80 });
  const dotY = useSpring(my, { stiffness: 2000, damping: 80 });

  /* Inner ring — subtle lag */
  const iX = useSpring(mx, { stiffness: 450, damping: 32 });
  const iY = useSpring(my, { stiffness: 450, damping: 32 });

  /* Outer ring — heavier lag */
  const oX = useSpring(mx, { stiffness: 130, damping: 22 });
  const oY = useSpring(my, { stiffness: 130, damping: 22 });

  /* Trail managed via refs + RAF (zero React re-renders) */
  const trailEls  = useRef([]);
  const histBuf   = useRef([]);
  const colorRef  = useRef(C_GREEN);
  const rafId     = useRef(null);

  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const touchTimer = setTimeout(() => setIsTouch(touch), 0);
    if (touch) return () => clearTimeout(touchTimer);

    /* Hide system cursor */
    document.documentElement.style.cursor = "none";

    const onMove = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      histBuf.current.push({ x: e.clientX, y: e.clientY });
      if (histBuf.current.length > TRAIL * 5) histBuf.current.shift();
    };

    const onOver = (e) => {
      const t = e.target;
      if (t.closest("a, button, [role='button'], select, label")) {
        setHover("link");
      } else if (t.closest("p, h1, h2, h3, h4, h5, h6, li, blockquote")) {
        setHover("text");
      } else {
        setHover("default");
      }
    };

    const onClick = (e) => {
      const id = Date.now() + Math.random();
      setClicks(prev => [...prev, { x: e.clientX, y: e.clientY, id }]);
      setTimeout(() => setClicks(prev => prev.filter(c => c.id !== id)), 650);
    };

    /* RAF trail loop */
    const loop = () => {
      const h = histBuf.current;
      if (h.length > 1) {
        const step = Math.max(1, Math.floor(h.length / TRAIL));
        for (let i = 0; i < TRAIL; i++) {
          const el = trailEls.current[i];
          if (!el) continue;
          const idx = Math.max(0, h.length - 1 - i * step);
          const { x, y } = h[idx];
          const size    = Math.max(1, 5.5 - i * 0.45);
          const opacity = (1 - i / TRAIL) * 0.5;
          el.style.transform = `translate3d(${x - size / 2}px,${y - size / 2}px,0)`;
          el.style.opacity = String(opacity);
          el.style.width   = `${size}px`;
          el.style.height  = `${size}px`;
          el.style.background = colorRef.current;
        }
      }
      rafId.current = requestAnimationFrame(loop);
    };
    rafId.current = requestAnimationFrame(loop);

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove",  onMove);
    window.addEventListener("mouseover",  onOver);
    window.addEventListener("click",      onClick);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    const visTimer = setTimeout(() => setVisible(true), 0);

    return () => {
      clearTimeout(touchTimer);
      clearTimeout(visTimer);
      document.documentElement.style.cursor = "";
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mouseover",  onOver);
      window.removeEventListener("click",      onClick);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [mx, my]);

  /* Keep colorRef in sync with hover state */
  useEffect(() => {
    colorRef.current = hover === "link" ? C_RED : C_GREEN;
  }, [hover]);

  if (isTouch) return null;

  const color = hover === "link" ? C_RED : C_GREEN;

  /* Outer ring size: 46px → margin: -23 */
  const OR = 46;
  /* Inner ring size: 20px → margin: -10 */
  const IR = 20;
  /* Dot size: 5px → margin: -2.5 */

  return (
    <>
      {/* ── Particle trail (DOM-managed, no re-renders) ── */}
      {Array.from({ length: TRAIL }, (_, i) => (
        <div
          key={i}
          ref={el => { trailEls.current[i] = el; }}
          className="pointer-events-none z-[9996]"
          style={{ position: "fixed", top: 0, left: 0, borderRadius: "50%" }}
        />
      ))}

      {/* ── Outer scope ring with corner tick marks ── */}
      <motion.div
        className="pointer-events-none z-[9998]"
        style={{
          position: "fixed",
          top: 0, left: 0,
          x: oX, y: oY,
          marginLeft: -(OR / 2),
          marginTop:  -(OR / 2),
          width:  OR,
          height: OR,
          borderRadius: "50%",
          borderWidth: "1px",
          borderStyle: "solid",
        }}
        animate={{
          borderColor: color,
          scale:  hover === "link" ? 1.7 : hover === "text" ? 0.4 : 1,
          scaleX: hover === "text" ? 0.12 : undefined,
          opacity: visible ? (hover === "link" ? 1 : 0.55) : 0,
        }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        {/* Corner tick marks — L-shaped brackets at each corner */}
        {[
          { top: -5,    left: -5,    borderTopWidth: "1.5px",    borderLeftWidth:   "1.5px"  },
          { top: -5,    right: -5,   borderTopWidth: "1.5px",    borderRightWidth:  "1.5px"  },
          { bottom: -5, left: -5,    borderBottomWidth: "1.5px", borderLeftWidth:   "1.5px"  },
          { bottom: -5, right: -5,   borderBottomWidth: "1.5px", borderRightWidth:  "1.5px"  },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 8, height: 8,
              borderStyle: "solid",
              borderTopWidth: 0,
              borderRightWidth: 0,
              borderBottomWidth: 0,
              borderLeftWidth: 0,
              borderColor: color,
              transition: "border-color 0.22s ease",
              ...s,
            }}
          />
        ))}
      </motion.div>

      {/* ── Inner ring ── */}
      <motion.div
        className="pointer-events-none z-[9999]"
        style={{
          position: "fixed",
          top: 0, left: 0,
          x: iX, y: iY,
          marginLeft: -(IR / 2),
          marginTop:  -(IR / 2),
          width:  IR,
          height: IR,
          borderRadius: "50%",
          borderWidth: "1px",
          borderStyle: "solid",
        }}
        animate={{
          borderColor: color,
          scale:   hover === "link" ? 0 : hover === "text" ? 0 : 1,
          opacity: visible ? 0.65 : 0,
        }}
        transition={{ duration: 0.18 }}
      />

      {/* ── Glowing dot ── */}
      <motion.div
        className="pointer-events-none z-[9999]"
        style={{
          position: "fixed",
          top: 0, left: 0,
          x: dotX, y: dotY,
          marginLeft: -2.5,
          marginTop:  -2.5,
          width: 5, height: 5,
          borderRadius: "50%",
        }}
        animate={{
          backgroundColor: color,
          boxShadow: `0 0 10px 3px ${color}90`,
          scale:   hover === "link" ? 2.2 : hover === "text" ? 1 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.14 }}
      />

      {/* ── Click burst ── */}
      <AnimatePresence>
        {clicks.map(c => (
          <motion.div
            key={c.id}
            className="pointer-events-none z-[9999]"
            style={{ position: "fixed", left: c.x, top: c.y }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Expanding ring on click */}
            <motion.div
              className="absolute rounded-full"
              style={{
                border: `1.5px solid ${color}`,
                left: -20, top: -20,
                width: 40, height: 40,
              }}
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            {/* Particle burst */}
            {BURST_ANGLES.map((angle) => (
              <motion.div
                key={angle}
                className="absolute rounded-full"
                style={{
                  width: 3.5, height: 3.5,
                  background: color,
                  boxShadow: `0 0 5px ${color}`,
                  left: -1.75, top: -1.75,
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos((angle * Math.PI) / 180) * 26,
                  y: Math.sin((angle * Math.PI) / 180) * 26,
                  opacity: 0,
                  scale: 0.2,
                }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              />
            ))}
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
