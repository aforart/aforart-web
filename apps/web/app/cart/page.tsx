"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { Cart } from "../../types";
import { api } from "../../lib/api";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const loadCart = async () => {
    try {
      const data = await api.getCart();
      setCart(data);
      const totalCount = data.items.reduce((sum, item) => sum + item.quantity, 0);
      localStorage.setItem("afa_cart_count", totalCount.toString());
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (itemId: string) => {
    try {
      setUpdating(true);
      const updated = await api.removeFromCart(itemId);
      setCart(updated);
      const totalCount = updated.items.reduce((sum, item) => sum + item.quantity, 0);
      localStorage.setItem("afa_cart_count", totalCount.toString());
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-xs text-on-surface-variant bg-surface">
        Retrieving acquisition cart...
      </main>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <main className="min-h-screen pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
          COMMERCE & ACQUISITION
        </span>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal tracking-tight mb-4 leading-tight">
          Acquisition <span className="italic">Cart</span>
        </h1>
        <p className="font-body text-base text-on-surface-variant max-w-xl leading-relaxed">
          Review your selected museum-grade original artworks, custom archival framing, and direct institutional acquisition details.
        </p>
      </div>

      {isEmpty ? (
        <div className="p-16 border border-outline bg-white text-center max-w-xl mx-auto my-12 shadow-sm">
          <ShoppingBag size={48} className="mx-auto text-on-surface-variant/60 mb-4" />
          <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-normal mb-3">Your Cart is Empty</h2>
          <p className="font-body text-sm text-on-surface-variant mb-8 leading-relaxed">
            Explore our curated catalog of original museum-standard paintings, limited editions, and archival physical plates.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/artworks"
              className="px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors"
            >
              Browse Collection
            </Link>
            <Link
              href="/commissions/new"
              className="px-8 py-3.5 bg-transparent border border-outline text-on-surface font-body text-sm font-medium hover:border-on-surface hover:bg-surface-container-low transition-all"
            >
              Commission Work
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="p-6 border border-outline bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-colors shadow-sm"
              >
                <div className="flex items-center gap-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.artwork_image_url}
                    alt={item.artwork_title}
                    className="w-24 h-24 object-cover border border-outline bg-surface-container flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-headline text-xl text-on-surface font-medium mb-1">
                      {item.artwork_title}
                    </h3>
                    <p className="font-mono text-xs text-on-surface-variant mb-2">{item.artist_name}</p>
                    <div className="inline-block px-2.5 py-1 border border-outline bg-surface font-mono text-[11px] text-secondary">
                      Frame: {item.frame_selection.replace("_", " ")}
                      {item.frame_price > 0 && ` (+₹${item.frame_price.toLocaleString("en-IN")})`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-outline">
                  <div className="text-right">
                    <strong className="font-headline text-xl font-normal text-on-surface block">
                      ₹{item.line_total.toLocaleString("en-IN")}
                    </strong>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      Qty: {item.quantity} × ₹{(item.unit_price + item.frame_price).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    disabled={updating}
                    className="p-2 text-on-surface-variant hover:text-secondary transition-colors"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Financials Summary */}
          <div className="p-8 border border-outline bg-white shadow-sm space-y-6">
            <h3 className="font-headline text-2xl text-on-surface font-normal pb-4 border-b border-outline">
              Order Summary
            </h3>

            <div className="space-y-3 font-mono text-xs text-on-surface-variant pb-6 border-b border-outline">
              <div className="flex justify-between">
                <span>Artworks Subtotal:</span>
                <span className="text-on-surface font-medium">₹{cart.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Custom Framing Total:</span>
                <span className="text-on-surface font-medium">₹{cart.framing_total.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Fine Art Insured Shipping:</span>
                <span className="text-secondary font-medium">Complimentary (India)</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated GST / Tax (12%):</span>
                <span className="text-on-surface font-medium">₹{cart.estimated_tax.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline mb-6">
              <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
                Total Due:
              </span>
              <strong className="font-headline text-3xl font-normal text-on-surface">
                ₹{cart.grand_total.toLocaleString("en-IN")}
              </strong>
            </div>

            <Link
              href="/checkout"
              className="w-full py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={15} />
            </Link>

            <div className="flex items-center gap-2 font-mono text-[11px] text-on-surface-variant justify-center pt-2">
              <ShieldCheck size={14} className="text-secondary" /> Authenticity & Insurance Guaranteed
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
