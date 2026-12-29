"use client";

import { useEffect, useState, useCallback } from "react";
import AdminShell from "@/components/AdminShell";
import {
  getProjects, createProject, updateProject, deleteProject, toggleFeatured,
} from "@/lib/adminApi";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiEdit2, FiTrash2, FiStar, FiLoader, FiX, FiCheck } from "react-icons/fi";

const EMPTY = {
  title: "", slug: "", description: "", longDescription: "", category: "AI & Automation",
  thumbnail: "", videoUrl: "", liveUrl: "", githubUrl: "", tags: "", technologies: "",
  challenge: "", solution: "", results: "",
  color: "#22d3ee", year: new Date().getFullYear(), featured: false, published: true,
};

const CATEGORIES = [
  "AI & Automation",
  "Growth & MarTech",
  "ML & Data",
  "Full-Stack SaaS",
  "Client Websites",
  "Development",
  "Video Editing",
  "Motion Graphics",
  "Graphic Design",
  "Content Creation",
  "Branding",
];

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-[#555] text-xs mb-1.5 block">{label}</label>
      <input
        className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none transition-all"
        style={{ background: "#071116", border: "1px solid #222", caretColor: "#22d3ee" }}
        onFocus={(e) => (e.target.style.borderColor = "#22d3ee")}
        onBlur={(e) => (e.target.style.borderColor = "#222")}
        {...props}
      />
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      <label className="text-[#555] text-xs mb-1.5 block">{label}</label>
      <textarea
        rows={3}
        className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none transition-all resize-none"
        style={{ background: "#071116", border: "1px solid #222", caretColor: "#22d3ee" }}
        onFocus={(e) => (e.target.style.borderColor = "#22d3ee")}
        onBlur={(e) => (e.target.style.borderColor = "#222")}
        {...props}
      />
    </div>
  );
}

function Select({ label, children, ...props }) {
  return (
    <div>
      <label className="text-[#555] text-xs mb-1.5 block">{label}</label>
      <select
        className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
        style={{ background: "#071116", border: "1px solid #222" }}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

function ProjectModal({ project, onClose, onSaved }) {
  const editing = !!project._id;
  const [form, setForm] = useState(project);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        tags: typeof form.tags === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : form.tags,
        technologies: typeof form.technologies === "string" ? form.technologies.split(",").map((t) => t.trim()).filter(Boolean) : form.technologies,
      };
      if (editing) {
        await updateProject(project._id, payload);
      } else {
        await createProject(payload);
      }
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-xl rounded-2xl border overflow-hidden"
        style={{ background: "#111", borderColor: "#222" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#1a1a1a" }}>
          <h2 className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>
            {editing ? "Edit Project" : "New Project"}
          </h2>
          <button onClick={onClose} style={{ color: "#444" }}><FiX size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[75vh]">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Title *" value={form.title} onChange={(e) => set("title", e.target.value)} required />
            <Input label="Slug *" value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="my-project" required />
          </div>
          <Textarea label="Short Description *" value={form.description} onChange={(e) => set("description", e.target.value)} required />
          <Textarea label="Full Case Study Overview" value={form.longDescription || ""} onChange={(e) => set("longDescription", e.target.value)} placeholder="Detailed project story shown in the case study modal and full page..." />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </Select>
            <Input label="Year" value={form.year || ""} onChange={(e) => set("year", e.target.value)} placeholder="2024" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Thumbnail URL" value={form.thumbnail || ""} onChange={(e) => set("thumbnail", e.target.value)} />
            <Input label="Accent Color" type="color" value={form.color || "#22d3ee"} onChange={(e) => set("color", e.target.value)} />
          </div>
          <Input label="Video / Demo Reel URL (MP4)" value={form.videoUrl || ""} onChange={(e) => set("videoUrl", e.target.value)} placeholder="https://..." />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Live URL" value={form.liveUrl || ""} onChange={(e) => set("liveUrl", e.target.value)} />
            <Input label="GitHub URL" value={form.githubUrl || ""} onChange={(e) => set("githubUrl", e.target.value)} />
          </div>
          <Textarea label="Challenge" value={form.challenge || ""} onChange={(e) => set("challenge", e.target.value)} placeholder="What problem needed solving?" />
          <Textarea label="Solution" value={form.solution || ""} onChange={(e) => set("solution", e.target.value)} placeholder="How did you architect/design it?" />
          <Textarea label="Results / Impact" value={form.results || ""} onChange={(e) => set("results", e.target.value)} placeholder="Metrics, reach, or client outcome..." />
          <Input label="Tags (comma-separated)" value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags} onChange={(e) => set("tags", e.target.value)} />
          <Input label="Technologies (comma-separated)" value={Array.isArray(form.technologies) ? form.technologies.join(", ") : form.technologies} onChange={(e) => set("technologies", e.target.value)} />
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-[#A0A0A0] cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="accent-[#22d3ee]" />
              Featured on homepage
            </label>
            <label className="flex items-center gap-2 text-sm text-[#A0A0A0] cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="accent-[#22d3ee]" />
              Published
            </label>
          </div>

          {error && <p className="text-xs py-2 px-3 rounded-lg" style={{ background: "#38bdf818", color: "#38bdf8" }}>{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm" style={{ color: "#555", border: "1px solid #222" }}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2" style={{ background: "#22d3ee", color: "#03080a" }}>
              {saving ? <FiLoader size={13} className="animate-spin" /> : <FiCheck size={13} />}
              {editing ? "Save Changes" : "Create Project"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | project object
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    getProjects()
      .then((res) => setProjects(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let active = true;
    getProjects()
      .then((res) => { if (active) setProjects(res.data || []); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleToggle = async (id) => {
    await toggleFeatured(id);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    setDeleting(id);
    try { await deleteProject(id); load(); }
    catch (e) { alert(e.message); }
    finally { setDeleting(null); }
  };

  return (
    <AdminShell>
      <div className="max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-display)" }}>Projects</h1>
            <p className="text-[#444] text-sm">{projects.length} total</p>
          </div>
          <button
            onClick={() => setModal({ ...EMPTY })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "#22d3ee", color: "#03080a" }}
          >
            <FiPlus size={15} /> Add Project
          </button>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#22d3ee" }}>
            <FiLoader size={14} className="animate-spin" /> Loading…
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#333] text-sm">No projects yet. Add your first one.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {projects.map((p, i) => (
              <motion.div
                key={p._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border group"
                style={{ background: "#071116", borderColor: "#1a1a1a" }}
              >
                {/* Color dot */}
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: p.color || "#22d3ee" }} />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{p.title}</p>
                  <p className="text-[#444] text-xs mt-0.5">{p.category} · {p.year}</p>
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {p.featured && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#FFD70020", color: "#FFD700" }}>
                      Featured
                    </span>
                  )}
                  {!p.published && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#33333380", color: "#555" }}>
                      Draft
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleToggle(p._id)}
                    title={p.featured ? "Remove from featured" : "Mark as featured"}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                    style={{ color: p.featured ? "#FFD700" : "#333", background: "#111" }}
                  >
                    <FiStar size={14} />
                  </button>
                  <button
                    onClick={() => setModal({ ...p, tags: Array.isArray(p.tags) ? p.tags.join(", ") : p.tags, technologies: Array.isArray(p.technologies) ? p.technologies.join(", ") : p.technologies })}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                    style={{ color: "#555", background: "#111" }}
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    disabled={deleting === p._id}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                    style={{ color: "#555", background: "#111" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#38bdf8")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                  >
                    {deleting === p._id ? <FiLoader size={13} className="animate-spin" /> : <FiTrash2 size={14} />}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && (
          <ProjectModal
            project={modal}
            onClose={() => setModal(null)}
            onSaved={() => { setModal(null); load(); }}
          />
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
