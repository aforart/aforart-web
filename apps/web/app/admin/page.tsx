"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Layers,
  ShoppingBag,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  RefreshCw,
  Plus,
  CheckCircle2,
} from "lucide-react";
import { api } from "../../lib/api";
import { Artwork, Commission } from "../../types";

export default function AdminDashboardPage() {
  const [kpis, setKpis] = useState<any>(null);
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "artworks" | "commissions" | "audit">("overview");

  const loadData = async () => {
    try {
      setLoading(true);
      const [dashRes, artRes, commRes, logsRes] = await Promise.allSettled([
        api.getAdminDashboard(),
        api.getArtworks(),
        api.getAdminCommissions(),
        api.getAdminAuditLogs(),
      ]);

      if (dashRes.status === "fulfilled") setKpis(dashRes.value.kpis);
      if (artRes.status === "fulfilled") setArtworks(artRes.value);
      if (commRes.status === "fulfilled") setCommissions(commRes.value);
      if (logsRes.status === "fulfilled") setAuditLogs(logsRes.value);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateCommissionStatus = async (id: string, newStatus: string) => {
    try {
      await api.updateCommission(id, { status: newStatus });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && !kpis) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-sm text-cyan-bright">
        Loading administrative telemetry...
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      {/* Dashboard Topbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-border">
        <div>
          <span className="eyebrow mb-1">
            <Activity size={14} /> Back-Office Operations
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            Administrative <span className="text-cyan-bright">Intelligence</span>
          </h1>
          <p className="font-mono text-xs text-text-muted mt-1">
            Inventory control, commission pipeline, live revenue, and cryptographic audit logs.
          </p>
        </div>

        <button
          onClick={loadData}
          className="btn-ghost text-xs px-4 h-10 self-start md:self-auto"
        >
          <RefreshCw size={14} /> Sync Live Database
        </button>
      </div>

      {/* KPI Cards Strip */}
      {kpis && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="p-6 rounded-xl border border-border bg-card">
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-dim block mb-1">
              Active Inventory
            </span>
            <strong className="font-display text-3xl font-black text-white block">
              {kpis.total_artworks}
            </strong>
            <span className="font-mono text-xs text-cyan-bright">
              {kpis.available_artworks} available for acquisition
            </span>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-dim block mb-1">
              Settled Revenue
            </span>
            <strong className="font-display text-3xl font-black text-white block">
              ₹{kpis.total_revenue.toLocaleString("en-IN")}
            </strong>
            <span className="font-mono text-xs text-cyan-bright">
              {kpis.total_orders} completed acquisitions
            </span>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-dim block mb-1">
              Spatial Commissions
            </span>
            <strong className="font-display text-3xl font-black text-white block">
              {kpis.active_commissions}
            </strong>
            <span className="font-mono text-xs text-purple-bright">Active in pipeline</span>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-dim block mb-1">
              Room Visualizations
            </span>
            <strong className="font-display text-3xl font-black text-white block">
              {kpis.gallery_projects}
            </strong>
            <span className="font-mono text-xs text-chrome">Saved user spaces</span>
          </div>
        </div>
      )}

      {/* Tab Switcher */}
      <div className="flex gap-2 border-b border-border mb-8 font-mono text-xs overflow-x-auto pb-1">
        {[
          { key: "overview", label: "Overview & Health" },
          { key: "artworks", label: `Artwork Inventory (${artworks.length})` },
          { key: "commissions", label: `Commission Pipeline (${commissions.length})` },
          { key: "audit", label: `Audit Trail (${auditLogs.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-5 py-3 font-bold uppercase tracking-wider transition-colors whitespace-nowrap border-b-2 -mb-px ${
              activeTab === tab.key
                ? "border-cyan-bright text-cyan-bright bg-cyan/5"
                : "border-transparent text-text-muted hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── TAB 1: OVERVIEW ── */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-border bg-card">
            <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white mb-4">
              System Telemetry & Health
            </h3>
            <div className="space-y-3 font-mono text-xs text-text-muted">
              <div className="flex justify-between py-2 border-b border-border/60">
                <span>FastAPI Backend Engine:</span>
                <span className="text-cyan-bright font-bold">ONLINE (/api/v1)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border/60">
                <span>PostgreSQL / SQLAlchemy 2.x:</span>
                <span className="text-cyan-bright font-bold">CONNECTED</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border/60">
                <span>Python Image Processing Worker:</span>
                <span className="text-cyan-bright font-bold">READY (OpenCV + Pillow)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border/60">
                <span>Object Storage Bucket:</span>
                <span className="text-cyan-bright font-bold">ACTIVE (/uploads)</span>
              </div>
              <div className="flex justify-between py-2">
                <span>Encryption & Password Hash:</span>
                <span className="text-cyan-bright font-bold">BCRYPT SALT-12</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-border bg-card">
            <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white mb-4">
              Physical Exhibition Venue Sync
            </h3>
            <div className="font-mono text-xs text-text-muted space-y-3 leading-relaxed">
              <p>
                <strong className="text-white block">Gallery Veda, Chennai</strong>
                Real-time stock synchronization between physical gallery sales and online inquiries.
              </p>
              <p>
                Current Opening: <span className="text-cyan-bright">A for ART</span> (Prabakaran Swaminathan & Sutharth S. Prabakaran; Curated by Surweesh S. Prabakaran).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: ARTWORKS INVENTORY ── */}
      {activeTab === "artworks" && (
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-void border-b border-border text-text-dim uppercase tracking-wider">
                <tr>
                  <th className="p-4">Artwork</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Dimensions</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Edition</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {artworks.map((art) => (
                  <tr key={art.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={art.primary_image_url}
                        alt={art.title}
                        className="w-10 h-10 rounded object-cover bg-gunmetal"
                      />
                      <div>
                        <strong className="text-white block">{art.title}</strong>
                        <span className="text-text-dim text-[11px]">{art.artist_name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-text-muted">{art.category}</td>
                    <td className="p-4 text-text-muted">{art.dimensions}</td>
                    <td className="p-4 text-white font-bold">
                      ₹{art.price.toLocaleString("en-IN")}
                    </td>
                    <td className="p-4 text-cyan-bright">{art.edition}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${
                          art.availability === "available"
                            ? "bg-cyan/15 text-cyan-bright border border-cyan/40"
                            : "bg-crimson/15 text-crimson-bright border border-crimson/40"
                        }`}
                      >
                        {art.availability}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 3: COMMISSION PIPELINE ── */}
      {activeTab === "commissions" && (
        <div className="space-y-4">
          {commissions.length === 0 ? (
            <div className="p-12 text-center rounded-xl border border-border bg-card font-mono text-xs text-text-muted">
              No commission requests currently in pipeline.
            </div>
          ) : (
            commissions.map((comm) => (
              <div
                key={comm.id}
                className="p-6 rounded-xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-bright mb-1">
                    <span className="px-2 py-0.5 rounded border border-cyan/30 bg-cyan/10">
                      {comm.project_type}
                    </span>
                    <span>· {comm.space_type} ({comm.location})</span>
                  </div>
                  <h4 className="font-display font-bold text-xl text-white mb-1">
                    Client: {comm.client_name} ({comm.client_email})
                  </h4>
                  <p className="font-mono text-xs text-text-muted max-w-xl line-clamp-2">
                    Dimensions: {comm.wall_dimensions} · Budget: {comm.budget_range} · &quot;{comm.description}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <select
                    value={comm.status}
                    onChange={(e) => handleUpdateCommissionStatus(comm.id, e.target.value)}
                    className="h-10 px-3 rounded border border-border bg-void text-xs font-mono text-white focus:border-cyan-bright focus:outline-none"
                  >
                    <option value="NEW">NEW</option>
                    <option value="REVIEWING">REVIEWING</option>
                    <option value="DISCUSSION">DISCUSSION</option>
                    <option value="QUOTED">QUOTED</option>
                    <option value="APPROVED">APPROVED</option>
                    <option value="IN PROGRESS">IN PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── TAB 4: AUDIT LOGS ── */}
      {activeTab === "audit" && (
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-void border-b border-border text-text-dim uppercase tracking-wider">
                <tr>
                  <th className="p-4">Timestamp</th>
                  <th className="p-4">Actor</th>
                  <th className="p-4">Action</th>
                  <th className="p-4">Resource</th>
                  <th className="p-4">Changes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 text-text-dim">{log.created_at}</td>
                    <td className="p-4 text-cyan-bright">{log.actor_email || "System"}</td>
                    <td className="p-4 font-bold text-white">{log.action}</td>
                    <td className="p-4 text-text-muted">{log.resource_type}:{log.resource_id}</td>
                    <td className="p-4 text-text-dim">{JSON.stringify(log.changes)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}

