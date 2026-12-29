"use client";

import { useEffect, useState, useCallback } from "react";
import AdminShell from "@/components/AdminShell";
import { getReels, createReel, updateReel, deleteReel } from "@/lib/adminApi";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiEdit2, FiTrash2, FiLoader, FiX, FiCheck, FiFilm } from "react-icons/fi";

const CATEGORIES = ["Instagram Reels", "Commercial", "Travel", "Motion", "Fintech", "Corporate", "Short Film"];

const EMPTY = {
  title: "", category: "Instagram Reels", type: "", videoUrl: "", thumbnailUrl: "",
  previewUrl: "", duration: "", client: "", description: "", tags: "", views: "",
  color: "#22d3ee", motionPreset: "orbit", featured: false, published: true, order: 0,
};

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

function ReelModal({ reel, onClose, onSaved }) {
  const editing = !!reel._id;
  const [form, setForm] = useState(reel);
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
      };
      if (editing) { await updateReel(reel._id, payload); }
      else { await createReel(payload); }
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
        className="w-full max-w-lg rounded-2xl border overflow-hidden"
        style={{ background: "#111", borderColor: "#222" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#1a1a1a" }}>
          <h2 className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>
            {editing ? "Edit Reel" : "New Reel"}
          </h2>
          <button onClick={onClose} style={{ color: "#444" }}><FiX size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[75vh]">
          <Input label="Title *" value={form.title} onChange={(e) => set("title", e.target.value)} required />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </Select>
            <Input label="Duration (e.g. 1:30)" value={form.duration || ""} onChange={(e) => set("duration", e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Motion Type (for Motion Lab)" value={form.type || ""} onChange={(e) => set("type", e.target.value)} placeholder="Logo Animation, UI Motion..." />
            <Input label="Accent Color" type="color" value={form.color || "#22d3ee"} onChange={(e) => set("color", e.target.value)} />
          </div>
          <Input label="Description" value={form.description || ""} onChange={(e) => set("description", e.target.value)} placeholder="Short summary of this reel or motion piece" />
          <Input label="Video URL (MP4 / Vimeo / YouTube)" value={form.videoUrl || ""} onChange={(e) => set("videoUrl", e.target.value)} />
          <Input label="Thumbnail URL" value={form.thumbnailUrl || ""} onChange={(e) => set("thumbnailUrl", e.target.value)} />
          <Input label="Preview URL (short clip for hover)" value={form.previewUrl || ""} onChange={(e) => set("previewUrl", e.target.value)} />
          <div className="grid grid-cols-3 gap-4">
            <Input label="Client" value={form.client || ""} onChange={(e) => set("client", e.target.value)} />
            <Input label="Views (e.g. 120K)" value={form.views || ""} onChange={(e) => set("views", e.target.value)} />
            <Input label="Order (sort position)" type="number" value={form.order || 0} onChange={(e) => set("order", Number(e.target.value))} />
          </div>
          <Input label="Tags (comma-separated)" value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags} onChange={(e) => set("tags", e.target.value)} />
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-[#A0A0A0] cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="accent-[#22d3ee]" />
              Featured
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
              {editing ? "Save Changes" : "Add Reel"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function ReelsAdminPage() {
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    getReels()
      .then((res) => setReels(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let active = true;
    getReels()
      .then((res) => { if (active) setReels(res.data || []); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this reel?")) return;
    setDeleting(id);
    try { await deleteReel(id); load(); }
    catch (e) { alert(e.message); }
    finally { setDeleting(null); }
  };

  return (
    <AdminShell>
      <div className="max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-display)" }}>Reels</h1>
            <p className="text-[#444] text-sm">{reels.length} total</p>
          </div>
          <button
            onClick={() => setModal({ ...EMPTY })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "#22d3ee", color: "#03080a" }}
          >
            <FiPlus size={15} /> Add Reel
          </button>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#22d3ee" }}>
            <FiLoader size={14} className="animate-spin" /> Loading…
          </div>
        ) : reels.length === 0 ? (
          <div className="text-center py-20">
            <FiFilm size={32} className="mx-auto mb-3" style={{ color: "#222" }} />
            <p className="text-[#333] text-sm">No reels yet. Add your first one.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {reels.map((r, i) => (
              <motion.div
                key={r._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border group"
                style={{ background: "#071116", borderColor: "#1a1a1a" }}
              >
                {/* Thumbnail */}
                <div
                  className="w-14 h-14 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center"
                  style={{ background: "#1a1a1a" }}
                >
                  {r.thumbnailUrl ? (
                    <img src={r.thumbnailUrl} alt={r.title} className="w-full h-full object-cover" />
                  ) : (
                    <FiFilm size={18} style={{ color: "#333" }} />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{r.title}</p>
                  <p className="text-[#444] text-xs mt-0.5">{r.category}{r.duration ? ` · ${r.duration}` : ""}{r.client ? ` · ${r.client}` : ""}</p>
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {r.featured && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#FFD70020", color: "#FFD700" }}>Featured</span>
                  )}
                  {!r.published && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#33333380", color: "#555" }}>Draft</span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setModal({ ...r, tags: Array.isArray(r.tags) ? r.tags.join(", ") : r.tags })}
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ color: "#555", background: "#111" }}
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(r._id)}
                    disabled={deleting === r._id}
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ color: "#555", background: "#111" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#38bdf8")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                  >
                    {deleting === r._id ? <FiLoader size={13} className="animate-spin" /> : <FiTrash2 size={14} />}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && (
          <ReelModal
            reel={modal}
            onClose={() => setModal(null)}
            onSaved={() => { setModal(null); load(); }}
          />
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
