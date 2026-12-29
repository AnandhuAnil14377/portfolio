"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiLock, FiMail, FiEye, FiEyeOff, FiLoader } from "react-icons/fi";
import { useAuth } from "@/hooks/useAuth";

export default function AdminLogin() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await login(form.email, form.password);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Invalid credentials");
      setStatus("error");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#03080a" }}
    >
      {/* Grid bg */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(34, 211, 238,0.05) 0%, transparent 70%)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl overflow-hidden mx-auto mb-4">
            <img src="/logo.png" alt="Anandhu Anil" className="w-full h-full object-cover" />
          </div>
          <h1
            className="text-white text-xl font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Admin Panel
          </h1>
          <p className="text-[#555] text-sm mt-1">Sign in to manage your portfolio</p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-7 border"
          style={{ background: "#071116", borderColor: "rgba(34,211,238,0.2)" }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-[#A0A0A0] text-xs mb-2 block">Email</label>
              <div className="relative">
                <FiMail
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#444" }}
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="admin@example.com"
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                  style={{
                    background: "#071116",
                    border: "1px solid #222",
                    caretColor: "#22d3ee",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#22d3ee")}
                  onBlur={(e) => (e.target.style.borderColor = "#222")}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[#A0A0A0] text-xs mb-2 block">Password</label>
              <div className="relative">
                <FiLock
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#444" }}
                />
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                  style={{
                    background: "#071116",
                    border: "1px solid #222",
                    caretColor: "#22d3ee",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#22d3ee")}
                  onBlur={(e) => (e.target.style.borderColor = "#222")}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#444" }}
                >
                  {showPwd ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs py-2 px-3 rounded-lg"
                style={{ background: "#38bdf818", color: "#38bdf8", border: "1px solid #38bdf830" }}
              >
                {error}
              </motion.p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 mt-2"
              style={{
                background: status === "loading" ? "#00cc8f" : "#22d3ee",
                color: "#03080a",
                opacity: status === "loading" ? 0.8 : 1,
              }}
            >
              {status === "loading" ? (
                <><FiLoader size={15} className="animate-spin" /> Signing in…</>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[#333] text-xs mt-6">
          <Link href="/" className="hover:text-[#555] transition-colors">← Back to portfolio</Link>
        </p>
      </motion.div>
    </div>
  );
}
