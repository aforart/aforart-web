"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, Send } from "lucide-react";

export default function NewCommissionPage() {
  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    organization: "",
    projectType: "Architectural Wall Mural",
    spaceType: "Residential Penthouse / Villa",
    location: "Chennai, India",
    wallDimensions: "18ft width × 12ft height",
    budgetRange: "₹3,00,000 - ₹8,00,000",
    timelineExpectation: "2-3 Months",
    artisticPreferences: "Desire dark obsidian textural palette with subtle metallic/carbon highlights.",
    description: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const submissionPayload = {
      _subject: `New Spatial Commission Inquiry — ${formData.clientName || "Client"}`,
      _template: "table",
      _captcha: "false",
      "Client Name": formData.clientName,
      "Email Address": formData.clientEmail,
      "Phone Number": formData.clientPhone,
      "Organization / Practice": formData.organization || "N/A",
      "Project Medium / Type": formData.projectType,
      "Space Classification": formData.spaceType,
      "Site Location": formData.location,
      "Estimated Wall Dimensions": formData.wallDimensions,
      "Expected Budget Range": formData.budgetRange,
      "Target Timeline": formData.timelineExpectation,
      "Artistic Preferences": formData.artisticPreferences,
      "Detailed Space Description": formData.description,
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
        // Fallback: submit standard form to FormSubmit directly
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
    <main className="min-h-screen pt-20 pb-24 px-6 md:px-12 max-w-4xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <Link
        href="/home"
        className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-on-surface uppercase tracking-wider mb-8 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Space
      </Link>

      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
          BESPOKE SPATIAL WORKS
        </span>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal tracking-tight mb-4 leading-tight">
          Commission a <span className="italic">Mural or Artwork</span>
        </h1>
        <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-2xl font-normal">
          Collaborate directly with Prabakaran Swaminathan and Sutharth S. Prabakaran on site-specific architectural murals, tailored canvases, and large-scale spatial installations.
        </p>
      </div>

      {submitted ? (
        <div className="p-12 md:p-16 bg-white border border-outline text-center shadow-sm">
          <CheckCircle2 size={52} className="text-secondary mx-auto mb-6" />
          <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal mb-4">
            Commission Request Received
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto mb-8 leading-relaxed font-normal">
            Your commission brief has been routed directly to <strong className="text-on-surface">aforart.official@gmail.com</strong>. Our curatorial team will review your architectural specifications and contact you within 24 to 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/"
              className="px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors"
            >
              Return to Entry Gateway
            </Link>
            <Link
              href="/artworks"
              className="px-8 py-3.5 bg-transparent border border-outline text-on-surface font-body text-sm font-medium hover:border-on-surface transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        </div>
      ) : (
        <form
          action="https://formsubmit.co/aforart.official@gmail.com"
          method="POST"
          onSubmit={handleSubmit}
          className="p-8 md:p-12 bg-white border border-outline shadow-sm space-y-10"
        >
          {/* FormSubmit Configuration Flags */}
          <input type="hidden" name="_subject" value="New Spatial Commission Inquiry — A FOR ART" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />

          {errorMsg && (
            <div className="p-4 border border-outline bg-surface-container-low font-mono text-xs text-error">
              {errorMsg}
            </div>
          )}

          {/* Section 1: Contact Information */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl text-on-surface font-medium pb-2 border-b border-outline">
              1. Contact Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-mono text-xs">
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="clientName"
                  required
                  value={formData.clientName}
                  onChange={handleChange}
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
                  name="clientEmail"
                  required
                  value={formData.clientEmail}
                  onChange={handleChange}
                  placeholder="vikram@example.com"
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="clientPhone"
                  value={formData.clientPhone}
                  onChange={handleChange}
                  placeholder="+91 98400 00000"
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Organization / Interior Practice (Optional)
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Architectural firm, collector group, etc."
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Architectural Space & Scope */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl text-on-surface font-medium pb-2 border-b border-outline">
              2. Architectural Space &amp; Scope
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-mono text-xs">
              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Project Medium / Type
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                >
                  <option value="Architectural Wall Mural">Architectural Wall Mural</option>
                  <option value="Custom Dimensional Canvas">Custom Dimensional Canvas</option>
                  <option value="Spatial Light / Sculptural Installation">Spatial Light / Sculptural Installation</option>
                  <option value="Corporate / Hotel Curation Cycle">Corporate / Hotel Curation Cycle</option>
                </select>
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Space Classification
                </label>
                <select
                  name="spaceType"
                  value={formData.spaceType}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                >
                  <option value="Residential Penthouse / Villa">Residential Penthouse / Villa</option>
                  <option value="Commercial Headquarter">Commercial Headquarter</option>
                  <option value="Luxury Hotel / Hospitality">Luxury Hotel / Hospitality</option>
                  <option value="Institutional Museum / Gallery">Institutional Museum / Gallery</option>
                </select>
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Site Location (City, Country) *
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Estimated Wall Dimensions *
                </label>
                <input
                  type="text"
                  name="wallDimensions"
                  required
                  value={formData.wallDimensions}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Aesthetic Vision & Timeline */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl text-on-surface font-medium pb-2 border-b border-outline">
              3. Aesthetic Vision &amp; Timeline
            </h3>
            <div className="space-y-5 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                    Expected Budget Range *
                  </label>
                  <input
                    type="text"
                    name="budgetRange"
                    required
                    value={formData.budgetRange}
                    onChange={handleChange}
                    className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                    Target Completion Timeline *
                  </label>
                  <input
                    type="text"
                    name="timelineExpectation"
                    required
                    value={formData.timelineExpectation}
                    onChange={handleChange}
                    className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Artistic / Thematic Preferences
                </label>
                <input
                  type="text"
                  name="artisticPreferences"
                  value={formData.artisticPreferences}
                  onChange={handleChange}
                  className="w-full h-11 px-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Detailed Space &amp; Concept Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your architectural environment, lighting conditions, and the conceptual tone you wish to establish..."
                  className="w-full p-4 border border-outline bg-surface text-on-surface focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-primary text-surface font-body text-sm font-medium tracking-wide hover:bg-secondary transition-colors inline-flex items-center justify-center space-x-2.5 cursor-pointer disabled:opacity-60"
          >
            <Send size={15} />
            <span>{submitting ? "Transmitting..." : "Submit Commission Inquiry"}</span>
          </button>
        </form>
      )}
    </main>
  );
}
