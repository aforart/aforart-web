"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, LogOut, Package, Sparkles, Paintbrush, ArrowRight } from "lucide-react";
import { api } from "../../lib/api";

export default function AccountPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("Collector");
  const [role, setRole] = useState("customer");

  useEffect(() => {
    const storedName = localStorage.getItem("afa_user_name");
    const storedRole = localStorage.getItem("afa_user_role");
    if (storedName) setUserName(storedName);
    if (storedRole) setRole(storedRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("afa_token");
    localStorage.removeItem("afa_user_role");
    localStorage.removeItem("afa_user_name");
    router.push("/login");
  };

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12 pb-6 border-b border-border">
        <div>
          <span className="eyebrow mb-1">Collector Portal</span>
          <h1 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-white">
            Welcome, {userName}
          </h1>
          <p className="font-mono text-xs text-text-muted mt-0.5">
            Role: <span className="text-cyan-bright uppercase">{role}</span> · Private Patron Vault
          </p>
        </div>

        <div className="flex items-center gap-3">
          {(role === "admin" || role === "curator") && (
            <Link href="/admin" className="btn-primary text-xs">
              Go to Admin Console
            </Link>
          )}
          <button onClick={handleLogout} className="btn-ghost text-xs">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 rounded-xl border border-border bg-card">
          <Package size={24} className="text-cyan-bright mb-3" />
          <h3 className="font-display font-bold text-xl text-white mb-1">Curatorial Archive</h3>
          <p className="font-body text-xs text-text-muted mb-4">
            Explore authentic museum catalogue plates and limited editions.
          </p>
          <Link href="/artworks" className="font-mono text-xs text-cyan-bright hover:underline">
            Explore Artworks →
          </Link>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card">
          <Paintbrush size={24} className="text-purple-bright mb-3" />
          <h3 className="font-display font-bold text-xl text-white mb-1">Custom Commissions</h3>
          <p className="font-body text-xs text-text-muted mb-4">
            Track spatial mural inquiries and custom canvas consultations.
          </p>
          <Link href="/commissions/new" className="font-mono text-xs text-purple-bright hover:underline">
            Submit New Request →
          </Link>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card">
          <Package size={24} className="text-chrome mb-3" />
          <h3 className="font-display font-bold text-xl text-white mb-1">Acquisition Ledger</h3>
          <p className="font-body text-xs text-text-muted mb-4">
            Inspect order receipts, insured shipping tracking, and certificates.
          </p>
          <Link href="/cart" className="font-mono text-xs text-chrome hover:underline">
            View Current Cart →
          </Link>
        </div>
      </div>
    </main>
  );
}

