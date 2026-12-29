"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiCode, FiFilm, FiGithub } from "react-icons/fi";
import { GITHUB_REPOS_URL } from "@/data/portfolioData";

const navLinks = [
  { label: "Home",     page: "/",         scrollId: "home"           },
  { label: "About",    page: "/about",    scrollId: "about"          },
  { label: "Command",  page: "/#command", scrollId: "command-center" },
  { label: "Work",     page: "/projects", scrollId: "projects"       },
  { label: "Studio",   page: "/motion",   scrollId: "studio"         },
  { label: "Contact",  page: "/contact",  scrollId: "contact"        },
];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setMenuOpen(false), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  const handleNav = (link) => {
    if (isHome && link.scrollId) {
      scrollTo(link.scrollId);
    } else {
      router.push(link.page);
    }
    setMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (isHome) scrollTo("home");
    else router.push("/");
  };

  const isActive = (link) => pathname === link.page;

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(3, 8, 10, 0.88)" : "rgba(3, 8, 10, 0.45)",
          backdropFilter: "blur(18px)",
          borderBottom: scrolled
            ? "1px solid rgba(34, 211, 238, 0.22)"
            : "1px solid rgba(34, 211, 238, 0.08)",
        }}
      >
        <div className="site-container py-3.5 flex items-center justify-between">
          {/* Left Brand matching video 00:00 — Tech </> + Editing Film/Keyframe badge */}
          <button
            onClick={handleLogoClick}
            className="group flex items-center gap-2.5 text-left transition-opacity duration-300 hover:opacity-85"
          >
            <span
              className="relative w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.45)]"
              style={{
                background: "rgba(34, 211, 238, 0.12)",
                borderColor: "rgba(34, 211, 238, 0.45)",
                color: "#22d3ee",
              }}
            >
              <FiCode size={15} className="group-hover:scale-90 transition-transform" />
              <span
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded flex items-center justify-center border bg-[#03080a] text-[#a78bfa]"
                style={{ borderColor: "rgba(167, 139, 250, 0.6)" }}
                title="Tech & Editing"
              >
                <FiFilm size={9} />
              </span>
            </span>
            <div className="leading-none">
              <span className="block text-white font-semibold text-sm tracking-tight">
                Anandhu Anil
              </span>
              <span className="hidden sm:block text-[#22d3ee] font-mono-hud text-[10px] tracking-[0.12em] uppercase mt-0.5">
                TECH // EDITING · OS
              </span>
            </div>
          </button>

          {/* Centered Nav Links */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-medium tracking-wide">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNav(link)}
                  className="transition-colors duration-200 relative group py-1"
                  style={{ color: isActive(link) ? "#22d3ee" : "#cbd5e1" }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-0 left-0 h-[1.5px] bg-[#22d3ee] transition-all duration-300 group-hover:w-full"
                    style={{ width: isActive(link) ? "100%" : "0%" }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Right Action Pills */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={GITHUB_REPOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub tech repositories"
              title="All Tech Projects on GitHub"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
              style={{
                borderColor: "rgba(148, 163, 184, 0.25)",
                color: "#cbd5e1",
                background: "rgba(7, 17, 22, 0.7)",
              }}
            >
              <FiGithub size={13} />
              <span className="font-mono-hud text-[11px]">GitHub</span>
            </a>

            <button
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              aria-label="Open quick search"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
              style={{
                borderColor: "rgba(148, 163, 184, 0.25)",
                color: "#cbd5e1",
                background: "rgba(7, 17, 22, 0.7)",
              }}
            >
              <FiSearch size={12} />
              <span className="font-mono-hud text-[11px]">⌘K</span>
            </button>

            <button
              onClick={() => (isHome ? scrollTo("contact") : router.push("/contact"))}
              className="px-5 py-2 text-xs font-semibold rounded-full border transition-all duration-300 hover:bg-[#22d3ee] hover:text-[#03080a] hover:shadow-[0_0_24px_rgba(34,211,238,0.45)]"
              style={{
                borderColor: "rgba(240, 249, 255, 0.35)",
                color: "#f0f9ff",
                background: "rgba(7, 17, 22, 0.6)",
              }}
            >
              Hire Me
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="block w-6 h-[1.5px] bg-white origin-center" />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block w-6 h-[1.5px] bg-[#22d3ee]" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="block w-6 h-[1.5px] bg-white origin-center" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[63px] left-0 right-0 z-40 lg:hidden"
            style={{
              background: "rgba(3, 8, 10, 0.96)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(34, 211, 238, 0.22)",
            }}
          >
            <div className="px-6 py-6 flex flex-col items-center gap-3 text-sm">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link)}
                  className="w-full py-2.5 border-b border-white/10 transition-colors duration-200 text-center"
                  style={{ color: isActive(link) ? "#22d3ee" : "#e2e8f0" }}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  window.dispatchEvent(new Event("open-command-palette"));
                }}
                className="w-full py-2.5 text-xs rounded-full border border-[#22d3ee]/30 bg-[#071116] text-[#cbd5e1] flex items-center justify-center gap-2 mt-1"
              >
                <FiSearch size={13} /> Search Works (⌘K)
              </button>
              <a
                href={GITHUB_REPOS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full py-2.5 text-xs rounded-full border border-white/15 bg-[#071116] text-[#cbd5e1] flex items-center justify-center gap-2"
              >
                <FiGithub size={13} /> GitHub Tech Projects
              </a>
              <button
                onClick={() => {
                  if (isHome) scrollTo("contact");
                  else router.push("/contact");
                  setMenuOpen(false);
                }}
                className="w-full py-3 text-xs font-semibold rounded-full text-center"
                style={{ background: "#22d3ee", color: "#03080a" }}
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
