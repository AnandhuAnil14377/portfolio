"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "It depends on the scope. A logo animation takes 2–4 days. A video edit is 3–7 days. A full website is 2–6 weeks. I'll give you a clear timeline before we start.",
  },
  {
    q: "What's your revision policy?",
    a: "All projects include 2 rounds of revisions. Additional revisions are billed at an hourly rate. I aim to nail it within the first round by thorough discovery upfront.",
  },
  {
    q: "How do payments work?",
    a: "For most projects: 50% upfront to begin, 50% on completion and delivery. For larger projects, we can structure milestone payments.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely. I work remotely with clients worldwide. Communication is via email, WhatsApp, or video call — whichever you prefer.",
  },
  {
    q: "What file formats will I receive?",
    a: "Whatever you need. MP4, MOV, PNG, PDF, SVG, Figma files, source code, Lottie JSON — you get all source files and exports.",
  },
  {
    q: "Can you handle rush projects?",
    a: "Yes, with a rush surcharge (typically 30–50% extra depending on timeline). Always reach out and I'll tell you if it's doable.",
  },
];

function FAQItem({ q, a, i, inView }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="border-b"
      style={{ borderColor: "#1a1a1a" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span
          className="text-white text-sm font-medium group-hover:text-[#22d3ee] transition-colors duration-200"
        >
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <FiChevronDown size={18} style={{ color: open ? "#22d3ee" : "#444444" }} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[#A0A0A0] text-sm leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ContactFAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: "#03080a", borderTop: "1px solid #071116" }}
    >
      <div className="max-w-3xl mx-auto px-6">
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
            FAQs
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Common{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Questions
            </span>
          </h2>
        </motion.div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} {...faq} i={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
