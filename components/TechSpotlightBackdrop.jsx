"use client";

import { useMotionTemplate, useMotionValue, useSpring, motion } from "framer-motion";

export default function TechSpotlightBackdrop({ children, className = "", id, style = {} }) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const sx = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const sy = useSpring(mouseY, { stiffness: 160, damping: 24 });

  const beam = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgba(34, 211, 238,0.11), rgba(56, 189, 248,0.04) 40%, transparent 72%)`;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      id={id}
      onMouseMove={handleMove}
      className={`relative overflow-hidden ${className}`}
      style={{ background: "#03080a", ...style }}
    >
      {/* Subtle 26px dot-matrix grid */}
      <div className="absolute inset-0 pointer-events-none dot-matrix-bg opacity-55" />

      {/* Interactive cursor light beam */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: beam }}
      />

      {children}
    </div>
  );
}
