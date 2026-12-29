"use client";

import Link from "next/link";
import { FiLinkedin, FiGithub, FiMail, FiArrowUp, FiCode } from "react-icons/fi";
import { SITE_CONFIG } from "@/data/portfolioData";

const footerLinks = {
  Work: [
    { label: "Command Center", href: "/#command-center" },
    { label: "Projects", href: "/projects" },
    { label: "Motion Studio", href: "/motion" },
    { label: "Services", href: "/services" },
  ],
  Profile: [
    { label: "About & Resume", href: "/about" },
    { label: "Reels", href: "/reels" },
    { label: "Contact", href: "/contact" },
    { label: "Admin CMS", href: "/admin" },
  ],
};

const ICON_MAP = {
  linkedin: FiLinkedin,
  github: FiGithub,
  mail: FiMail,
};

const socials = SITE_CONFIG.socials.map((s) => ({
  icon: ICON_MAP[s.key] || FiGithub,
  href: s.href,
  label: s.label,
}));

export default function FooterSection() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      className="relative z-10 overflow-hidden"
      style={{
        background: "#03080a",
        borderTop: "1px solid rgba(34, 211, 238, 0.16)",
      }}
    >
      <div className="site-container pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center border"
                style={{
                  background: "rgba(34, 211, 238, 0.12)",
                  borderColor: "rgba(34, 211, 238, 0.45)",
                  color: "#22d3ee",
                }}
              >
                <FiCode size={16} />
              </span>
              <span className="text-white font-semibold text-base">
                Anandhu Anil
              </span>
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed max-w-sm mb-6">
              {SITE_CONFIG.role}. Shipping full-stack SaaS, AI automation pipelines,
              and conversion-focused MarTech systems from {SITE_CONFIG.location}.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-[#22d3ee]/25 text-[#94a3b8] hover:text-[#22d3ee] hover:border-[#22d3ee] transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-white text-xs font-mono-hud uppercase tracking-wider mb-4">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[#94a3b8] text-sm hover:text-[#22d3ee] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748b] text-xs">
            © {new Date().getFullYear()} Anandhu Anil. All rights reserved.
          </p>
          <p className="text-[#64748b] text-xs">
            Engineered by <span className="text-[#22d3ee]">Anandhu Anil</span>
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-9 h-9 rounded-full border border-[#22d3ee]/30 text-[#22d3ee] flex items-center justify-center hover:bg-[#22d3ee] hover:text-[#03080a] transition-colors"
          >
            <FiArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
