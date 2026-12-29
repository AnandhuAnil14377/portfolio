"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiGitBranch, FiStar, FiCode } from "react-icons/fi";
import {
  GITHUB_REPOS_FALLBACK,
  GITHUB_REPOS_URL,
  GITHUB_PROFILE_URL,
} from "@/data/portfolioData";

const LANG_COLORS = {
  Python: "#38bdf8",
  TypeScript: "#22d3ee",
  JavaScript: "#facc15",
  HTML: "#a78bfa",
  CSS: "#2dd4bf",
};

export default function GitHubReposStrip({ compact = false }) {
  const [repos, setRepos] = useState(GITHUB_REPOS_FALLBACK);
  const [syncedLive, setSyncedLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/AnandhuAnil14377/repos?sort=updated&per_page=100")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const clean = data
          .filter((r) => !r.fork && r.name !== "AnandhuAnil14377")
          .slice(0, 9);
        if (clean.length > 0) {
          setRepos(clean);
          setSyncedLive(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visibleRepos = compact ? repos.slice(0, 6) : repos;

  return (
    <div className="mt-12 rounded-2xl border border-cyan-400/20 bg-[#061015]/90 p-5 sm:p-7 shadow-[0_0_32px_rgba(34,211,238,0.08)]">
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
            <FiGithub size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-hud text-[10px] tracking-[0.2em] text-cyan-400 uppercase">
                GITHUB.COM/ANANDHUANIL14377
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono-hud text-[9px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {syncedLive ? "LIVE API SYNC" : `${visibleRepos.length} PUBLIC REPOS`}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              All Open-Source &amp; Tech Repositories
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono-hud text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            Profile <FiExternalLink size={12} />
          </a>
          <a
            href={GITHUB_REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-xs font-semibold text-[#031015] shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-transform hover:scale-[1.03]"
          >
            <FiGithub size={14} />
            View All Repos on GitHub
            <FiExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Repo Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleRepos.map((repo, idx) => {
          const lang = repo.language || "Tech";
          const langColor = LANG_COLORS[lang] || "#22d3ee";
          return (
            <motion.a
              key={repo.id || repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.25) }}
              whileHover={{ y: -3 }}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#040a0d] p-4 transition-colors hover:border-cyan-400/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <FiGitBranch className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
                    <span className="truncate font-mono-hud text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <FiExternalLink className="h-3.5 w-3.5 flex-shrink-0 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-2">
                  {repo.description ||
                    "Technical project repository by Anandhu Anil on GitHub."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10 font-mono-hud text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: langColor }}
                  />
                  {lang}
                </span>

                <div className="flex items-center gap-3 text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <FiStar size={11} /> {repo.stargazers_count ?? 0}
                  </span>
                  <span className="inline-flex items-center gap-1 text-cyan-300">
                    <FiCode size={11} /> Source
                  </span>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
