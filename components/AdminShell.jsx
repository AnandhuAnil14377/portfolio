"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiGrid,
  FiFolder,
  FiMail,
  FiFilm,
  FiLogOut,
  FiExternalLink,
} from "react-icons/fi";
import { useAuth } from "@/hooks/useAuth";

const NAV = [
  { href: "/admin/dashboard", icon: FiGrid, label: "Dashboard" },
  { href: "/admin/projects", icon: FiFolder, label: "Projects" },
  { href: "/admin/messages", icon: FiMail, label: "Messages" },
  { href: "/admin/reels", icon: FiFilm, label: "Reels" },
];

export default function AdminShell({ children }) {
  const { user, loading, logout, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/admin/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#03080a" }}>
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "#22d3ee", borderTopColor: "transparent" }} />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: "#03080a" }}>
      {/* Sidebar */}
      <aside
        className="w-full md:w-56 flex-shrink-0 flex flex-col border-b md:border-b-0 md:border-r md:min-h-screen"
        style={{ background: "#071116", borderColor: "#1a1a1a" }}
      >
        {/* Brand */}
        <div className="p-5 border-b" style={{ borderColor: "#1a1a1a" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0">
              <img src="/logo-mono.PNG" alt="Anandhu Anil" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-white text-xs font-semibold leading-none">Anandhu Anil</p>
              <p className="text-[#444] text-[10px] mt-0.5">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 flex md:flex-col flex-row gap-1 overflow-x-auto md:overflow-x-visible" style={{ scrollbarWidth: "none" }}>
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200"
                style={{
                  background: active ? "#22d3ee10" : "transparent",
                  color: active ? "#22d3ee" : "#555",
                  borderLeft: active ? "2px solid #22d3ee" : "2px solid transparent",
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t space-y-1" style={{ borderColor: "#1a1a1a" }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-200"
            style={{ color: "#444" }}
          >
            <FiExternalLink size={14} />
            View Site
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-200 text-left"
            style={{ color: "#444" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#38bdf8")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#444")}
          >
            <FiLogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-auto">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-4 md:p-8"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
