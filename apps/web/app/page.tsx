"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function EntryGatewayPage() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleEnter = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsTransitioning(true);
    setTimeout(() => {
      router.push("/home");
    }, 350);
  };

  return (
    <div
      className={`min-h-screen bg-surface transition-opacity duration-500 ease-out ${
        isTransitioning ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* ─────────────────────────────────────────────────────────────
          1. FIRST VIEWPORT — THE ESSENTIAL INSTITUTIONAL INTRODUCTION
          (Intentional spaciousness, zero technical metadata/coordinates)
          ───────────────────────────────────────────────────────────── */}
      <section className="min-h-[calc(100vh-73px)] flex flex-col justify-between items-center px-6 md:px-12 py-12 lg:py-16 max-w-5xl mx-auto">
        <div className="flex-1 flex flex-col justify-center items-center w-full text-center my-auto">
          {/* Central Logo Composition with generous breathing room */}
          <div className="mb-10 sm:mb-12 group cursor-default">
            <div className="p-8 sm:p-12 md:p-14 bg-white border border-outline relative shadow-sm inline-block">
              {/* Fine corner registration brackets */}
              <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t border-l border-on-surface/40"></span>
              <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t border-r border-on-surface/40"></span>
              <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b border-l border-on-surface/40"></span>
              <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b border-r border-on-surface/40"></span>

              <img
                src="/assets/afa_gateway_logo.png"
                alt="A FOR ART brand identity monogram"
                className="w-48 sm:w-60 md:w-64 h-auto object-contain mx-auto select-none"
              />
            </div>
          </div>

          {/* Institutional Epigraph */}
          <div className="space-y-4 mb-10 max-w-xl mx-auto">
            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl italic text-on-surface tracking-tight font-normal">
              &ldquo;Curiosity Matters&rdquo;
            </h1>
            <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed font-normal">
              An art sanctuary dedicated to spatial architecture, contemporary curation, and timeless artistic interventions.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md mb-12 sm:mb-14">
            {/* Primary Action: Enters the Institutional Website */}
            <button
              onClick={handleEnter}
              className="w-full sm:w-auto px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium tracking-wide border border-transparent hover:bg-secondary transition-colors duration-200 text-center flex items-center justify-center space-x-2.5 rounded-none cursor-pointer"
            >
              <span>ENTER A FOR ART</span>
              <ArrowRight size={15} />
            </button>

            {/* Secondary Action: Explore Collection */}
            <Link
              href="/artworks"
              className="w-full sm:w-auto px-6 py-3.5 bg-transparent text-on-surface font-body text-sm font-medium border border-outline hover:border-on-surface hover:bg-surface-container-low transition-all duration-200 text-center flex items-center justify-center space-x-2 rounded-none"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ExternalLink size={15} />
            </Link>
          </div>
        </div>

        {/* Curation Specification (Ends the first viewport) */}
        <div className="w-full max-w-3xl pt-6 border-t border-outline">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-left gap-3 font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
            <span className="font-medium text-on-surface">CURATION SPECIFICATION</span>
            <span className="text-on-surface-variant/80 tracking-wide text-xs sm:text-[11px]">
              INTERDISCIPLINARY ART × PHILOSOPHY × TECHNOLOGY
            </span>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. BELOW THE FIRST FOLD — THREE INSTITUTIONAL DISCIPLINES
          (Continues naturally on scroll, understated editorial columns)
          ───────────────────────────────────────────────────────────── */}
      <section className="border-t border-outline bg-surface-container-lowest/50 py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant block mb-2">
              CURATORIAL AXES
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-normal">
              Three Curatorial Disciplines
            </h2>
          </div>

          {/* Three Clean Editorial Columns with subtle hairline separators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline bg-surface">
            {/* Discipline 01 */}
            <div className="p-8 border-b md:border-b-0 md:border-r border-outline flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant mb-3 block">
                  DISCIPLINE 01
                </span>
                <h3 className="font-headline text-2xl text-on-surface mb-3 font-normal">
                  Fine Art Acquisition
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  Original museum-standard paintings, limited editions, and archival physical artworks with documented provenance.
                </p>
              </div>
              <Link
                href="/artworks"
                className="font-mono text-xs text-secondary hover:text-on-surface transition-colors inline-flex items-center space-x-1.5"
              >
                <span>INDEX_CATALOGUE</span>
                <span>→</span>
              </Link>
            </div>

            {/* Discipline 02 */}
            <div className="p-8 border-b md:border-b-0 md:border-r border-outline flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant mb-3 block">
                  DISCIPLINE 02
                </span>
                <h3 className="font-headline text-2xl text-on-surface mb-3 font-normal">
                  Custom Murals &amp; Commissions
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  Site-specific artistic and architectural interventions developed for residential, corporate, and institutional environments.
                </p>
              </div>
              <Link
                href="/commissions/new"
                className="font-mono text-xs text-secondary hover:text-on-surface transition-colors inline-flex items-center space-x-1.5"
              >
                <span>COMMISSION_BRIEF</span>
                <span>→</span>
              </Link>
            </div>

            {/* Discipline 03 */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant mb-3 block">
                  DISCIPLINE 03
                </span>
                <h3 className="font-headline text-2xl text-on-surface mb-3 font-normal">
                  Philosophy &amp; Curatorial Body
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  Three decades of unbroken artistic inquiry exploring the relationship between art, ontology, aesthetics, and material form.
                </p>
              </div>
              <Link
                href="/about"
                className="font-mono text-xs text-secondary hover:text-on-surface transition-colors inline-flex items-center space-x-1.5"
              >
                <span>CURATORIAL_ARCHIVE</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Invitation to Enter the Institution */}
          <div className="mt-16 text-center">
            <button
              onClick={handleEnter}
              className="px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium tracking-wide hover:bg-secondary transition-colors inline-flex items-center space-x-2"
            >
              <span>ENTER TO SPACE</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
