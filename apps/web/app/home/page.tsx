"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function InstitutionalHomePage() {
  const router = useRouter();
  const [artistMenuOpen, setArtistMenuOpen] = useState(false);
  const artistMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (artistMenuRef.current && !artistMenuRef.current.contains(e.target as Node)) {
        setArtistMenuOpen(false);
      }
    }
    if (artistMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [artistMenuOpen]);

  return (
    <main className="min-h-screen bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01 — INSTITUTIONAL INTRODUCTION
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="max-w-4xl flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 mb-6 md:mb-8">
            <span className="font-mono text-xs text-on-surface-variant tracking-widest uppercase">
              A FOR ART / CONTEMPORARY ART &amp; CREATIVE EXPRESSION
            </span>
          </div>

          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.02] text-on-surface tracking-tight mb-8">
            A FOR ART
          </h1>

          <p className="font-headline text-2xl sm:text-3xl text-on-surface italic font-normal leading-snug mb-6 max-w-2xl">
            A contemporary art space dedicated to thoughtful curation, spatial expression, and the intersection of art, perception, and human experience.
          </p>

          <p className="font-body text-base text-on-surface-variant max-w-2xl mb-10 leading-relaxed font-normal">
            Rooted in three decades of unbroken fine arts practice, we conceive, curate, and install bespoke works that bridge raw material honesty—Belgian linen, natural earth pigments, intaglio archives, and spatial installations—with the living architecture of contemporary environments.
          </p>

          {/* Artists Horizontal Menu */}
          <div ref={artistMenuRef} className="inline-flex flex-col sm:flex-row sm:items-stretch gap-2">
            <button
              type="button"
              onClick={() => setArtistMenuOpen((prev) => !prev)}
              className="px-6 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors duration-200 text-left cursor-pointer whitespace-nowrap"
            >
              GALLERY
            </button>

            {artistMenuOpen && (
              <div className="flex flex-col sm:flex-row bg-white border border-outline shadow-sm divide-y sm:divide-y-0 sm:divide-x divide-outline">
                <button
                  type="button"
                  onClick={() => {
                    setArtistMenuOpen(false);
                    router.push("/artists/prabakaran-swaminathan");
                  }}
                  className="px-6 py-3.5 text-left font-body text-sm text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
                >
                  Prabhakaran Swaminathan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setArtistMenuOpen(false);
                    router.push("/artists/sutharth-prabakaran");
                  }}
                  className="px-6 py-3.5 text-left font-body text-sm text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sutharth S Prabakaran
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setArtistMenuOpen(false);
                    router.push("/commissions/new");
                  }}
                  className="px-6 py-3.5 text-left font-body text-sm text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
                >
                  Commission &amp; Custom
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline"></div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02 — OUR PHILOSOPHY
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 py-20 md:py-32" id="philosophy">
        <div className="space-y-8">
          <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
            <span className="w-1.5 h-1.5 bg-primary"></span>
            <span>02 // PHILOSOPHICAL FOUNDATION</span>
          </div>

          <h2 className="font-headline text-3xl sm:text-5xl md:text-6xl font-normal text-on-surface tracking-tight leading-[1.1]">
            Art is not simply something we observe.<br className="hidden sm:inline" />
            <span className="italic font-normal">It is something we experience.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 pt-6 font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
            <p>
              A FOR ART investigates how ideas acquire form, how objects acquire meaning, and how artistic expressions transform the spaces and experiences around us. We reject the notion that art belongs solely behind protective stanchions or inside speculative vaults.
            </p>
            <p>
              Rooted in thirty years of unbroken fine arts practice and contemporary computational inquiry, our work bridges raw material honesty—Belgian linen, earth pigments, hand-pulled etchings—with modern architectural dialogue and spatial immersion.
            </p>
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline"></div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03 — INSTITUTIONAL PHILOSOPHY (Art, Ontology, Technology)
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32" id="institutional-philosophy">
        <div className="space-y-8">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block">
            03 // ART &amp; PHILOSOPHY
          </span>

          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-normal text-on-surface tracking-tight leading-tight">
            The Relationship Between Art, Ontology, and Technology
          </h2>

          <div className="space-y-6 font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
            <p>
              In our formative years, education began with a formula: <em>&ldquo;A for Apple.&rdquo;</em> A symbol of rote memorization that flattened the infinite agency of human perception into an unquestioned label.
            </p>
            <p>
              A FOR ART inverts this foundation. We assert that <strong>A stands for ART</strong>—the primordial language through which ideas acquire physical form, objects acquire meaning, and consciousness interprets reality.
            </p>
            <p>
              We believe ideas are the new raw material. In an era dominated by algorithmic speed and synthetic outputs, human expression cannot survive through optimization alone. True artistic intervention requires material contemplation, creative friction, and an architectural space in which ideas can breathe.
            </p>
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline"></div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04 — CLOSING
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-36 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-4">
          04 // INVITATION
        </span>
        <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl italic font-normal text-on-surface tracking-tight mb-6">
          Make space for art.
        </h2>
        <p className="font-body text-base md:text-lg text-on-surface-variant max-w-lg mx-auto mb-10 leading-relaxed">
          Discover something meaningful. Bring it into your space.
        </p>
        <Link
          href="/gallery"
          className="inline-flex items-center space-x-3 px-10 py-4 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors"
        >
          <span>EXPLORE THE GALLERY</span>
          <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}

