"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Lock, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Cart } from "../../types";
import { api } from "../../lib/api";

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "Ananya Sharma",
    email: "ananya.sharma@example.com",
    phone: "+91 98401 23456",
    street: "14 Khader Nawaz Khan Road, Nungambakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600006",
    country: "India",
    paymentProvider: "mock_gateway",
  });

  useEffect(() => {
    async function fetchCart() {
      try {
        const c = await api.getCart();
        if (c.items.length === 0) {
          router.push("/cart");
          return;
        }
        setCart(c);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCart();
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErrorMsg(null);

      const payload = {
        guest_email: formData.email,
        guest_name: formData.fullName,
        guest_phone: formData.phone,
        shipping_address: {
          full_name: formData.fullName,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postal_code: formData.postalCode,
          country: formData.country,
          phone: formData.phone,
        },
        billing_address: {
          full_name: formData.fullName,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postal_code: formData.postalCode,
          country: formData.country,
          phone: formData.phone,
        },
        payment_provider: formData.paymentProvider,
      };

      const order = await api.checkout(payload);

      // Clear local cart badge
      localStorage.setItem("afa_cart_count", "0");
      window.dispatchEvent(new Event("storage"));

      // Route to order confirmation page
      router.push(`/orders/${order.id}`);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to complete acquisition settlement.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-xs text-on-surface-variant bg-surface">
        Preparing secure acquisition environment...
      </main>
    );
  }

  if (!cart) {
    return null;
  }

  return (
    <main className="min-h-screen pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-on-surface uppercase tracking-wider mb-8 transition-colors"
      >
        <ArrowLeft size={14} /> Return to Cart
      </Link>

      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
          ACQUISITION SETTLEMENT
        </span>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal tracking-tight mb-4 leading-tight">
          Secure <span className="italic">Acquisition Checkout</span>
        </h1>
        <p className="font-body text-base text-on-surface-variant max-w-2xl leading-relaxed">
          Specify collector credentials, courier destination, and settlement protocol for your archival acquisition.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-8 p-4 border border-outline bg-surface-container-low font-mono text-xs text-secondary">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Form Inputs (Cols 2) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Contact Details */}
          <div className="p-8 border border-outline bg-white shadow-sm space-y-6">
            <h3 className="font-headline text-2xl text-on-surface font-normal pb-4 border-b border-outline">
              1. Collector Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-mono text-xs">
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Contact Phone (For Insured Fine Art Courier) *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="p-8 border border-outline bg-white shadow-sm space-y-6">
            <h3 className="font-headline text-2xl text-on-surface font-normal pb-4 border-b border-outline">
              2. Insured Delivery Address
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-mono text-xs">
              <div className="sm:col-span-2">
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Street Address / Studio / Residence *
                </label>
                <input
                  type="text"
                  name="street"
                  required
                  value={formData.street}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">City *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  State / Province *
                </label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Postal Code (PIN) *
                </label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">Country</label>
                <input
                  type="text"
                  name="country"
                  disabled
                  value={formData.country}
                  className="w-full h-11 px-4 border border-outline bg-surface-container-low text-on-surface-variant"
                />
              </div>
            </div>
          </div>

          {/* Payment Gateway */}
          <div className="p-8 border border-outline bg-white shadow-sm space-y-6">
            <h3 className="font-headline text-2xl text-on-surface font-normal pb-4 border-b border-outline">
              3. Payment Settlement
            </h3>
            <div className="space-y-3 font-mono text-xs">
              <label className="p-4 border border-outline bg-surface flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentProvider"
                  value="mock_gateway"
                  checked={formData.paymentProvider === "mock_gateway"}
                  onChange={handleChange}
                  className="accent-primary"
                />
                <div>
                  <strong className="text-on-surface block font-medium">A FOR ART Instant Payment Gateway (Development Simulation)</strong>
                  <span className="text-on-surface-variant">Simulates instant server-side transaction authorization.</span>
                </div>
              </label>

              <label className="p-4 border border-outline bg-white flex items-center gap-3 cursor-pointer opacity-75">
                <input
                  type="radio"
                  name="paymentProvider"
                  value="stripe"
                  checked={formData.paymentProvider === "stripe"}
                  onChange={handleChange}
                  className="accent-primary"
                />
                <div>
                  <strong className="text-on-surface block font-medium">Credit / Debit Card (Stripe Adapter)</strong>
                  <span className="text-on-surface-variant">Encrypted card authorization.</span>
                </div>
              </label>

              <label className="p-4 border border-outline bg-white flex items-center gap-3 cursor-pointer opacity-75">
                <input
                  type="radio"
                  name="paymentProvider"
                  value="razorpay"
                  checked={formData.paymentProvider === "razorpay"}
                  onChange={handleChange}
                  className="accent-primary"
                />
                <div>
                  <strong className="text-on-surface block font-medium">UPI / NetBanking / Cards (Razorpay Adapter)</strong>
                  <span className="text-on-surface-variant">Standard Indian payment infrastructure.</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Financial Summary (Col 1) */}
        <div className="p-8 border border-outline bg-white shadow-sm sticky top-28 space-y-6">
          <h3 className="font-headline text-2xl text-on-surface font-normal pb-4 border-b border-outline">
            Acquisition Total
          </h3>

          <div className="space-y-3 font-mono text-xs text-on-surface-variant pb-6 border-b border-outline">
            <div className="flex justify-between">
              <span>Artworks Subtotal:</span>
              <span className="text-on-surface font-medium">₹{cart.subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Handcrafted Framing:</span>
              <span className="text-on-surface font-medium">₹{cart.framing_total.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Insured Shipping:</span>
              <span className="text-secondary font-medium">Complimentary</span>
            </div>
            <div className="flex justify-between">
              <span>GST / Taxes (12%):</span>
              <span className="text-on-surface font-medium">₹{cart.estimated_tax.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline mb-6">
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">Total Due:</span>
            <strong className="font-headline text-3xl font-normal text-on-surface">
              ₹{cart.grand_total.toLocaleString("en-IN")}
            </strong>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors flex items-center justify-center space-x-2"
          >
            <Lock size={15} />
            <span>{submitting ? "Authorizing..." : "Complete Acquisition"}</span>
          </button>

          <div className="space-y-2 font-mono text-[11px] text-on-surface-variant text-center pt-2">
            <p className="flex items-center justify-center gap-1.5 text-secondary">
              <ShieldCheck size={14} /> Server-Revalidated Price &amp; Availability
            </p>
            <p>Signed provenance certificate delivered with artwork.</p>
          </div>
        </div>
      </form>
    </main>
  );
}
