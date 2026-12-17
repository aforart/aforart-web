"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, ArrowRight, Package, Printer } from "lucide-react";
import { Order } from "../../../types";
import { api } from "../../../lib/api";

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        if (!orderId) return;
        const res = await api.getOrder(orderId);
        setOrder(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [orderId]);

  if (loading) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-sm text-cyan-bright">
        Retrieving order receipt...
      </main>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 max-w-xl mx-auto text-center">
        <h1 className="font-display font-bold text-3xl text-white mb-4">Order Not Found</h1>
        <Link href="/artworks" className="btn-primary">
          Back to Catalog
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-3xl mx-auto">
      <div className="p-8 md:p-12 rounded-2xl border border-cyan/40 bg-gradient-to-b from-cyan/10 via-card to-void shadow-2xl text-center mb-10">
        <CheckCircle2 size={56} className="text-cyan-bright mx-auto mb-6" />
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-bright block mb-2">
          Acquisition Confirmed
        </span>
        <h1 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-4">
          Order {order.order_number}
        </h1>
        <p className="font-body text-base text-text-muted max-w-md mx-auto mb-6 leading-relaxed">
          Thank you for supporting A FOR ART. Your original artwork acquisition has been recorded on our ledger and is now in preparation for custom museum packaging.
        </p>
        <div className="inline-block px-3 py-1 rounded border border-border bg-void/80 font-mono text-xs text-chrome">
          Status: <strong className="text-cyan-bright">{order.status}</strong> · Reference: {order.id}
        </div>
      </div>

      {/* Order Details Receipt */}
      <div className="p-8 rounded-2xl border border-border bg-card space-y-6 font-mono text-xs mb-10">
        <div className="flex justify-between items-center pb-4 border-b border-border">
          <span className="text-text-muted uppercase tracking-wider">Settlement Total:</span>
          <strong className="font-display text-2xl font-bold text-white">
            ₹{order.total_amount.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-border">
          <div>
            <span className="text-text-dim block mb-1">Delivering To:</span>
            <p className="text-white font-bold">{order.shipping_address?.full_name}</p>
            <p className="text-text-muted">{order.shipping_address?.street}</p>
            <p className="text-text-muted">
              {order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.postal_code}
            </p>
            <p className="text-text-muted">{order.shipping_address?.phone}</p>
          </div>

          <div>
            <span className="text-text-dim block mb-1">Shipping & Handling:</span>
            <p className="text-white font-bold">Complimentary Insured Courier</p>
            <p className="text-text-muted">Carrier: Special Art Transit Service</p>
            <p className="text-text-muted">Tracking: Assigned upon dispatch</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-text-dim pt-2">
          <ShieldCheck size={18} className="text-cyan-bright flex-shrink-0" />
          <span>Includes physical Certificate of Authenticity signed by the Artist & Curator.</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/artworks" className="btn-primary">
          Browse Collection
        </Link>
        <Link href="/contact" className="btn-ghost">
          Contact Curator
        </Link>
        <button
          onClick={() => window.print()}
          className="btn-ghost"
        >
          <Printer size={15} /> Print Receipt
        </button>
      </div>
    </main>
  );
}

