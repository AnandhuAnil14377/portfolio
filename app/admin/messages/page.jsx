"use client";

import { useEffect, useState, useCallback } from "react";
import AdminShell from "@/components/AdminShell";
import { getMessages, getMessage, deleteMessage } from "@/lib/adminApi";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiTrash2, FiLoader, FiX, FiCircle } from "react-icons/fi";

function MessageModal({ msg, onClose, onDelete }) {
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
        className="w-full max-w-lg rounded-2xl border"
        style={{ background: "#111", borderColor: "#222" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#1a1a1a" }}>
          <h2 className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>Message</h2>
          <button onClick={onClose} style={{ color: "#444" }}><FiX size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#444] text-xs mb-1">From</p>
              <p className="text-white">{msg.name}</p>
              <p className="text-[#555] text-xs">{msg.email}</p>
            </div>
            <div>
              <p className="text-[#444] text-xs mb-1">Subject</p>
              <p className="text-white text-sm">{msg.subject}</p>
            </div>
          </div>
          {(msg.service || msg.budget) && (
            <div className="flex gap-4 text-sm">
              {msg.service && <div><p className="text-[#444] text-xs mb-1">Service</p><p className="text-[#A0A0A0]">{msg.service}</p></div>}
              {msg.budget && <div><p className="text-[#444] text-xs mb-1">Budget</p><p className="text-[#A0A0A0]">{msg.budget}</p></div>}
            </div>
          )}
          <div>
            <p className="text-[#444] text-xs mb-2">Message</p>
            <p className="text-[#A0A0A0] text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
          </div>
          <p className="text-[#333] text-xs">{new Date(msg.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex justify-between items-center px-6 py-4 border-t" style={{ borderColor: "#1a1a1a" }}>
          <button
            onClick={() => { onDelete(msg._id); onClose(); }}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg"
            style={{ color: "#38bdf8", border: "1px solid #38bdf830" }}
          >
            <FiTrash2 size={13} /> Delete
          </button>
          <a
            href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg font-semibold"
            style={{ background: "#22d3ee", color: "#03080a" }}
          >
            <FiMail size={13} /> Reply via Email
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all"); // all | unread | read

  const load = useCallback(() => {
    setLoading(true);
    getMessages()
      .then((res) => setMessages(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let active = true;
    getMessages()
      .then((res) => { if (active) setMessages(res.data || []); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleOpen = async (msg) => {
    // Mark as read by fetching (server marks read on GET /:id)
    try {
      const res = await getMessage(msg._id);
      setSelected(res.data);
      setMessages((prev) => prev.map((m) => m._id === msg._id ? { ...m, read: true } : m));
    } catch {
      setSelected(msg);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this message?")) return;
    try { await deleteMessage(id); load(); }
    catch (e) { alert(e.message); }
  };

  const filtered = messages.filter((m) =>
    filter === "all" ? true : filter === "unread" ? !m.read : m.read
  );
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <AdminShell>
      <div className="max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-display)" }}>Messages</h1>
            <p className="text-[#444] text-sm">
              {messages.length} total
              {unreadCount > 0 && <span style={{ color: "#38bdf8" }}> · {unreadCount} unread</span>}
            </p>
          </div>
          <div className="flex gap-2">
            {["all", "unread", "read"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3 py-1.5 rounded-lg text-xs capitalize transition-all"
                style={{
                  background: filter === f ? "#22d3ee" : "transparent",
                  color: filter === f ? "#03080a" : "#555",
                  border: filter === f ? "1px solid #22d3ee" : "1px solid #222",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#22d3ee" }}>
            <FiLoader size={14} className="animate-spin" /> Loading…
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <FiMail size={32} className="mx-auto mb-3" style={{ color: "#222" }} />
            <p className="text-[#333] text-sm">No messages here.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((msg, i) => (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-start gap-4 px-5 py-4 rounded-xl border cursor-pointer group transition-all duration-200"
                style={{
                  background: msg.read ? "#071116" : "#0d1a14",
                  borderColor: msg.read ? "#1a1a1a" : "#22d3ee20",
                }}
                onClick={() => handleOpen(msg)}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#22d3ee40")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = msg.read ? "#1a1a1a" : "#22d3ee20")}
              >
                <div className="mt-1 flex-shrink-0">
                  {!msg.read ? (
                    <FiCircle size={8} fill="#22d3ee" style={{ color: "#22d3ee" }} />
                  ) : (
                    <FiCircle size={8} style={{ color: "#222" }} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className={`text-sm font-medium truncate ${msg.read ? "text-[#777]" : "text-white"}`}>
                      {msg.name}
                    </p>
                    <span className="text-[#333] text-xs flex-shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[#555] text-xs truncate">{msg.subject}</p>
                  <p className="text-[#333] text-xs truncate mt-0.5">{msg.message?.slice(0, 80)}…</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(msg._id); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 flex items-center justify-center rounded-lg flex-shrink-0"
                  style={{ color: "#444" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#38bdf8")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#444")}
                >
                  <FiTrash2 size={13} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <MessageModal
            msg={selected}
            onClose={() => setSelected(null)}
            onDelete={handleDelete}
          />
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
