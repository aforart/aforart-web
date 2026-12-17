"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { api } from "../../lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@aforart.org");
  const [password, setPassword] = useState("ArtMaster2026!");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorMsg(null);
      const res = await api.login(email, password);
      localStorage.setItem("afa_token", res.access_token);
      localStorage.setItem("afa_user_role", res.role);
      localStorage.setItem("afa_user_name", res.full_name);
      if (res.role === "admin" || res.role === "curator") {
        router.push("/admin");
      } else {
        router.push("/account");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen pt-36 pb-24 px-6 flex items-center justify-center">
      <div className="max-w-md w-full p-8 md:p-10 rounded-2xl border border-border bg-card shadow-2xl">
        <div className="text-center mb-8">
          <span className="font-display font-black text-2xl tracking-widest uppercase text-white block mb-2">
            A <span className="text-cyan-bright">FOR</span> ART
          </span>
          <p className="font-mono text-xs text-text-muted">
            Secure Authentication & Collector Portal
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3 rounded border border-crimson/40 bg-crimson/10 font-mono text-xs text-crimson-bright">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block text-text-muted mb-1">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded border border-border bg-void text-white focus:border-cyan-bright focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-text-muted mb-1">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded border border-border bg-void text-white focus:border-cyan-bright focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center mt-2"
          >
            {loading ? "Authenticating..." : "Sign In to Vault"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border font-mono text-[11px] text-text-dim space-y-1">
          <p>Demo Admin: admin@aforart.org (password: ArtMaster2026!)</p>
          <p>Demo Curator: surweeshsp@gmail.com (password: Curator2026!)</p>
        </div>
      </div>
    </main>
  );
}

