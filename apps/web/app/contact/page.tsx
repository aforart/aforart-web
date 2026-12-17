"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    category: "General Inquiry",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const submissionPayload = {
      _subject: `Curatorial Inquiry: ${formData.subject} — ${formData.name || "Patron"}`,
      _template: "table",
      _captcha: "false",
      "Full Name": formData.name,
      "Email Address": formData.email,
      "Phone Number": formData.phone || "N/A",
      "Inquiry Category": formData.category,
      "Subject": formData.subject,
      "Message / Inquiry": formData.message,
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/aforart.official@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(submissionPayload),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        // Fallback: standard submit
        const form = e.currentTarget;
        form.submit();
      }
    } catch {
      // Fallback submit
      const form = e.currentTarget;
      form.submit();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-20 pb-24 px-6 md:px-12 max-w-5xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <div className="mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
          CURATORIAL LIAISON
        </span>
        <h1 className="font-headline text-4xl sm:text-6xl font-normal tracking-tight text-on-surface mb-4">
          Contact &amp; <span className="italic">Inquiries</span>
        </h1>
        <p className="font-body text-base text-on-surface-variant max-w-2xl leading-relaxed font-normal">
          Reach our curatorial desk, press office, or artist liaisons regarding acquisitions, private viewings, or collaborative partnerships.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Contact Info Card */}
        <div className="p-8 bg-white border border-outline shadow-sm space-y-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-secondary block mb-2">
              CURATORIAL OFFICE
            </span>
            <h3 className="font-headline text-2xl text-on-surface font-medium mb-1">
              A FOR ART
            </h3>
            <p className="font-mono text-xs text-on-surface-variant leading-relaxed">
              Art Space &amp; Atelier
            </p>
            <p className="font-mono text-xs text-on-surface-variant mt-1">
              Chennai
            </p>
          </div>

          <div className="pt-6 border-t border-outline space-y-4 font-mono text-xs">
            <div>
              <span className="text-on-surface-variant uppercase tracking-wider block mb-1">
                Official Liaison Desk:
              </span>
              <a
                href="mailto:aforart.official@gmail.com"
                className="text-on-surface font-medium hover:text-secondary transition-colors underline underline-offset-4"
              >
                aforart.official@gmail.com
              </a>
              <p className="text-on-surface-variant mt-1">+91 93605 15112</p>
            </div>

            <div className="pt-2">
              <span className="text-on-surface-variant uppercase tracking-wider block mb-1">
                Response Protocol:
              </span>
              <p className="text-on-surface-variant leading-relaxed">
                All communications are routed directly to the curatorial desk and attended to within 24 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="p-12 md:p-16 bg-white border border-outline text-center shadow-sm">
              <CheckCircle2 size={52} className="text-secondary mx-auto mb-4" />
              <h3 className="font-headline text-3xl text-on-surface font-normal mb-2">
                Message Transmitted
              </h3>
              <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto mb-8 font-normal leading-relaxed">
                Your message has been delivered directly to <strong className="text-on-surface">aforart.official@gmail.com</strong>. Our curatorial team will respond within 24 hours.
              </p>
              <Link
                href="/artworks"
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors"
              >
                <span>Explore the Collection</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <form
              action="https://formsubmit.co/aforart.official@gmail.com"
              method="POST"
              onSubmit={handleSubmit}
              className="p-8 md:p-10 bg-white border border-outline shadow-sm space-y-5 font-mono text-xs"
            >
              {/* FormSubmit Configuration Flags */}
              <input type="hidden" name="_subject" value="New Curatorial Inquiry — A FOR ART" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />

              {errorMsg && (
                <div className="p-3 border border-outline bg-surface-container-low text-error">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Vikram Chandrasekhar"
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
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="vikram@example.com"
                    className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98400 00000"
                    className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                    Inquiry Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Artwork Acquisition">Artwork Acquisition</option>
                    <option value="Curatorial Collaboration">Curatorial Collaboration</option>
                    <option value="Press & Media">Press &amp; Media</option>
                    <option value="Licensing / IP">Licensing / IP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="State the nature of your inquiry, artwork references, or institutional collaboration..."
                  className="w-full p-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-primary text-surface font-body text-sm font-medium tracking-wide hover:bg-secondary transition-colors inline-flex items-center justify-center space-x-2.5 cursor-pointer disabled:opacity-60"
              >
                <Send size={15} />
                <span>{submitting ? "Transmitting..." : "Send Curatorial Message"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
