"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowLeft,
  Calendar,
  Layers,
  Ruler,
  Mail,
} from "lucide-react";
import ProductCard from "../../../components/ProductCard";
import { Artwork } from "../../../types";
import { api } from "../../../lib/api";
import { ALL_CURATED_WORKS } from "../../../lib/curatedWorks";

export default function ArtworkDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [selectedFrame, setSelectedFrame] = useState("none");
  const [loading, setLoading] = useState(true);

  const frameOptions = [
    { key: "none", label: "Raw Unframed Canvas / Archival Float", spec: "Museum Mount" },
    { key: "black_matte", label: "Deep Black Matte Wood Frame", spec: "Archival Shadowbox" },
    { key: "natural_oak", label: "Natural European Raw Oak", spec: "Solid European Oak" },
    { key: "walnut", label: "Solid American Walnut Exhibition Casing", spec: "Hand-finished Walnut" },
    { key: "white_lacquer", label: "Museum Alabaster White Lacquer", spec: "Contemporary Float" },
  ];

  useEffect(() => {
    async function load() {
      if (!slug) return;
      try {
        setLoading(true);
        // First check static curated collection
        const foundLocal = ALL_CURATED_WORKS.find(
          (a) => a.slug === slug || a.id === slug
        );

        if (foundLocal) {
          setArtwork(foundLocal);
          setLoading(false);
          return;
        }

        // Otherwise attempt API
        const artData = await api.getArtwork(slug);
        if (artData) {
          setArtwork(artData);
        } else {
          setArtwork(foundLocal || null);
        }
      } catch (err) {
        // Fallback to local
        const found = ALL_CURATED_WORKS.find(
          (a) => a.slug === slug || a.id === slug
        );
        setArtwork(found || null);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const related = useMemo(() => {
    if (!artwork) return [];
    return ALL_CURATED_WORKS.filter(
      (a) => a.id !== artwork.id && a.artist_name === artwork.artist_name
    ).slice(0, 3);
  }, [artwork]);

  if (loading) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-xs text-on-surface-variant bg-surface">
        Retrieving curatorial dossier...
      </main>
    );
  }

  if (!artwork) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 max-w-xl mx-auto text-center bg-surface text-on-surface">
        <h1 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal mb-4">Artwork Not Found</h1>
        <p className="font-body text-sm text-on-surface-variant mb-8">
          The requested plate identifier or catalogue entry could not be located in the current archive.
        </p>
        <Link
          href="/artworks"
          className="px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors inline-block"
        >
          Return to Catalogue
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 md:pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <Link
        href="/artworks"
        className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-on-surface uppercase tracking-wider mb-8 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 items-start">
        {/* Artwork Stage (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-outline p-6 md:p-10 shadow-sm relative">
          <div className="aspect-[4/5] bg-surface-container overflow-hidden flex items-center justify-center relative border border-outline/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={artwork.primary_image_url}
              alt={artwork.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
            />
            <div className="absolute top-3 left-3 px-2.5 py-1 bg-surface/95 border border-outline font-mono text-[10px] uppercase tracking-wider text-on-surface">
              {artwork.category}
            </div>
            <div className="absolute top-3 right-3 px-2.5 py-1 bg-surface/95 border border-outline font-mono text-[10px] text-secondary">
              {artwork.edition}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between font-mono text-xs text-on-surface-variant">
            <span>PLATE ID: {artwork.certificate_reference || `AFA-PS-${artwork.year}`}</span>
            <span>{artwork.dimensions}</span>
          </div>
        </div>

        {/* Acquisition & Narrative Panel (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <div className="font-mono text-xs text-secondary uppercase tracking-widest mb-2 font-medium">
              {artwork.artist_name || "Prabakaran Swaminathan"}
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl text-on-surface font-normal tracking-tight mb-4 leading-tight">
              {artwork.title}
            </h1>

            <div className="flex flex-wrap gap-4 font-mono text-xs text-on-surface-variant mb-6 pb-6 border-b border-outline">
              <span className="flex items-center gap-1.5">
                <Ruler size={13} className="text-secondary" /> {artwork.dimensions}
              </span>
              <span className="flex items-center gap-1.5">
                <Layers size={13} className="text-secondary" /> {artwork.medium}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-secondary" /> {artwork.year}
              </span>
            </div>

            {artwork.concept && (
              <blockquote className="font-headline text-base text-on-surface italic leading-relaxed mb-8 p-4 bg-white border border-outline border-l-2 border-l-secondary">
                &ldquo;{artwork.concept}&rdquo;
              </blockquote>
            )}

            {/* Frame Options */}
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-wider text-on-surface-variant block mb-3 font-medium">
                Select Archival Framing Specification:
              </span>
              <div className="space-y-2">
                {frameOptions.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setSelectedFrame(f.key)}
                    className={`w-full p-3 border text-left flex items-center justify-between text-xs font-mono transition-all cursor-pointer ${
                      selectedFrame === f.key
                        ? "border-primary bg-primary text-surface font-medium"
                        : "border-outline bg-white text-on-surface hover:border-on-surface"
                    }`}
                  >
                    <span>{f.label}</span>
                    <span className={selectedFrame === f.key ? "text-surface" : "text-secondary font-medium"}>
                      {f.spec}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Curatorial Acquisition Inquiry Box */}
            <div className="p-6 md:p-8 border border-outline bg-white shadow-sm space-y-6">
              <div className="flex items-baseline justify-between pb-4 border-b border-outline">
                <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
                  Acquisition Status:
                </span>
                <span className="font-headline text-2xl text-secondary font-normal italic">
                  {artwork.availability === "available" ? "Available on Request" : "Curatorial Archive"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/commissions/new?artwork=${encodeURIComponent(artwork.title)}`}
                  className="flex-1 py-3.5 bg-primary hover:bg-secondary text-surface text-sm font-body font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <Mail size={15} />
                  <span>Inquire for Acquisition</span>
                </Link>
                <Link
                  href="/contact"
                  className="py-3.5 px-6 bg-transparent border border-outline hover:border-on-surface text-on-surface text-xs font-mono tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                >
                  <span>Curatorial Desk</span>
                </Link>
              </div>

              <div className="pt-2 font-mono text-[11px] text-on-surface-variant flex items-center justify-center gap-2">
                <ShieldCheck size={14} className="text-secondary" />
                <span>Certificate of Authenticity issued by A FOR ART</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Museum Curatorial Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16 border-t border-outline">
        <div className="p-6 bg-white border border-outline shadow-sm">
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary block mb-2">
            01 // Philosophical Concept
          </span>
          <h4 className="font-headline text-xl text-on-surface font-normal mb-2">Inhabiting Being</h4>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">{artwork.concept}</p>
        </div>

        <div className="p-6 bg-white border border-outline shadow-sm">
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary block mb-2">
            02 // Material Description
          </span>
          <h4 className="font-headline text-xl text-on-surface font-normal mb-2">Raw Pigment &amp; Surface</h4>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">{artwork.description}</p>
        </div>

        <div className="p-6 bg-white border border-outline shadow-sm">
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary block mb-2">
            03 // Curatorial Provenance
          </span>
          <h4 className="font-headline text-xl text-on-surface font-normal mb-2">Direct Atelier</h4>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            Directly conserved and catalogued from the atelier of Prabakaran Swaminathan, Chennai, India. Unbroken custodial provenance.
          </p>
        </div>

        <div className="p-6 bg-white border border-outline shadow-sm">
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary block mb-2">
            04 // Verification &amp; Delivery
          </span>
          <h4 className="font-headline text-xl text-on-surface font-normal mb-2">Fine Art Courier</h4>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            Museum-grade crating and climate-monitored courier delivery across India and international cultural destinations.
          </p>
        </div>
      </section>

      {/* Related Artworks */}
      {related.length > 0 && (
        <section className="pt-20 border-t border-outline">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-1">
              CURATORIAL CONTINUUM
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-normal text-on-surface">
              More Works by Prabakaran Swaminathan
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((art) => (
              <ProductCard key={art.id} artwork={art} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
