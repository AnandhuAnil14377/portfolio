"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";
import { getProjects, getMessages, getReels } from "@/lib/adminApi";
import { FiFolder, FiMail, FiFilm, FiStar } from "react-icons/fi";
import { motion } from "framer-motion";

function StatCard({ icon: Icon, label, value, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-2xl p-6 border"
      style={{ background: "#071116", borderColor: "#1a1a1a" }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{ background: color + "15" }}
      >
        <Icon size={18} style={{ color }} />
      </div>
      <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>
        {value ?? "—"}
      </p>
      <p className="text-[#555] text-sm">{label}</p>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState({ projects: null, messages: null, reels: null, featured: null });

  useEffect(() => {
    Promise.allSettled([getProjects(), getMessages(), getReels()]).then(
      ([projects, messages, reels]) => {
        const p = projects.status === "fulfilled" ? projects.value.data : [];
        const m = messages.status === "fulfilled" ? messages.value.data : [];
        const r = reels.status === "fulfilled" ? reels.value.data : [];
        setStats({
          projects: p.length,
          messages: m.length,
          reels: r.length,
          featured: p.filter((x) => x.featured).length,
          unread: m.filter((x) => !x.read).length,
        });
      }
    );
  }, []);

  return (
    <AdminShell>
      <div className="max-w-5xl">
        <div className="mb-8">
          <h1 className="text-white text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-display)" }}>
            Dashboard
          </h1>
          <p className="text-[#444] text-sm">Overview of your portfolio content</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard icon={FiFolder} label="Total Projects" value={stats.projects} color="#22d3ee" delay={0} />
          <StatCard icon={FiStar} label="Featured" value={stats.featured} color="#FFD700" delay={0.08} />
          <StatCard icon={FiMail} label="Messages" value={stats.messages} color="#38bdf8" delay={0.16} />
          <StatCard icon={FiFilm} label="Reels" value={stats.reels} color="#22d3ee" delay={0.24} />
        </div>

        {stats.unread > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 px-5 py-4 rounded-xl border mb-6"
            style={{ background: "#38bdf810", borderColor: "#38bdf830" }}
          >
            <FiMail size={16} style={{ color: "#38bdf8" }} />
            <p className="text-sm" style={{ color: "#38bdf8" }}>
              You have <strong>{stats.unread}</strong> unread message{stats.unread !== 1 ? "s" : ""}.{" "}
              <a href="/admin/messages" className="underline">View inbox →</a>
            </p>
          </motion.div>
        )}

        {/* Quick links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { href: "/admin/projects", label: "Manage Projects", desc: "Add, edit or remove portfolio projects", color: "#22d3ee" },
            { href: "/admin/messages", label: "View Messages", desc: "Read contact form submissions", color: "#38bdf8" },
            { href: "/admin/reels", label: "Manage Reels", desc: "Upload and organise video reels", color: "#22d3ee" },
          ].map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              className="block rounded-xl p-5 border transition-all duration-300 group"
              style={{ background: "#071116", borderColor: "#1a1a1a" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = item.color + "40"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1a1a1a"; }}
            >
              <p className="text-white text-sm font-semibold mb-1 group-hover:text-[#22d3ee] transition-colors">
                {item.label}
              </p>
              <p className="text-[#444] text-xs">{item.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
