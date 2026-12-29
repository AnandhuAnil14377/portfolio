"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandStarMark } from "@/components/Navbar";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem("portfolio_intro_seen", "1");
    } catch {}
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("portfolio_intro_seen") === "1") {
        const t = setTimeout(() => setVisible(false), 0);
        return () => clearTimeout(t);
      }
    } catch {}

    const timer = setTimeout(dismiss, 1400);
    return () => clearTimeout(timer);
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden font-mono-hud"
          style={{ background: "#03080a" }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandStarMark size={52} />
            </motion.div>
            <div className="text-center space-y-1">
              <p className="text-white text-sm tracking-[0.14em] uppercase">
                ANANDHU ANIL
              </p>
              <p className="text-[#22d3ee] text-[11px] tracking-[0.16em] uppercase">
                Initializing Fluid Field &amp; Index
              </p>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              className="w-40 h-[1px] origin-left"
              style={{ background: "#22d3ee" }}
            />
          </div>

          <button
            onClick={dismiss}
            className="absolute bottom-8 right-8 px-3.5 py-1.5 rounded-sm text-[11px] uppercase border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
            style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)", color: "#cfcfcf" }}
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
