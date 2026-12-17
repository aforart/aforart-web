"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles, Building2, Eye, Compass, Layers } from "lucide-react";
import { Artwork } from "../../types";
import { api } from "../../lib/api";
import { PRABAKARAN_ARTWORKS, SUTHARTH_ARTWORKS } from "../../lib/curatedWorks";

export default function InstitutionalHomePage() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const art = await api.getArtworks();
        if (art && art.length > 0) {
          setArtworks(art);
        }
      } catch (err) {
        console.error("Error loading artworks:", err);
      }
    }
    loadData();
  }, []);

  // Curated showcase pieces if API is loading or offline
  const featuredWorks =
    artworks.length > 0
      ? artworks.slice(0, 4)
      : [
        PRABAKARAN_ARTWORKS[0],
        SUTHARTH_ARTWORKS[0],
        PRABAKARAN_ARTWORKS[1],
        SUTHARTH_ARTWORKS[1],
      ];

  const leadership = [
    {
      role: "Founder & Artist",
      name: "Prabhakaran Swaminathan",
      credentials: "Chennai College of Painting (1993) · Tamil State Fine Arts Academy Award (1998)",
      portrait: "/assets/entropy_portrait_1762595028.png",
      bio: "Prabhakaran Swaminathan is a contemporary multidisciplinary artist, writer and a poet from Chennai. He joined the Chennai College of Painting in 1993 and received the Tamil State Fine Arts Academy Award in 1998. A key member of the Genesis artist collective, he explores contemporary expression through painting, mixed media, and exhibition curation.",
      quote: "Art is a way of life, not a method. A method follows rules; life does not. Art exists beyond fixed structures — it is freedom.",
    },
    {
      role: "Contemporary Artist",
      name: "Sutharth S. Prabakaran",
      credentials: "BFA, College of Fine Arts and Crafts, Chennai",
      portrait: "/assets/entropy_portrait_1762595033.png",
      bio: "Born into an environment of rigorous artistic inquiry, Sutharth's multidisciplinary practice moves across spatial sculpture, digital installations, video, and experimental performance. Notable showcases include the Neelam Art Festival at Lalit Kala Akademi and national cultural forums.",
      quote: "Living in 2k generation, life is fast forwarded in 2X. I feel my work of art should try to make it 1.5X or best to 1X for a band of time.",
    },
    {
      role: "Curator & Research Lead",
      name: "Surweesh S. Prabakaran",
      credentials: "AIML Researcher & Interdisciplinary Curator",
      portrait: "/assets/entropy_portrait_1762595038.png",
      bio: "Surweesh S. Prabakaran operates at the intersection of Art, Science, and Technology. Raised in an art-rooted family, he learned early that expression is never merely an output — it is a reflection of what we absorb and silently carry within. As an AI researcher, he is drawn to how ideas form, investigating reinforcement learning systems, asymptotic behavior, and the boundaries between human meaning and algorithmic optimization.",
      quote: "Expression does not survive optimization. And when correctness becomes absolute, voice diminishes. What is art before it is named, categorized, or institutionalized?",
    },
  ];

  return (
    <main className="min-h-screen bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 01 — INSTITUTIONAL INTRODUCTION
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Statement */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-6 md:mb-8">
              <span className="font-mono text-xs text-on-surface-variant tracking-widest uppercase">
                A FOR ART / CONTEMPORARY ART &amp; CREATIVE EXPRESSION
              </span>
            </div>

            <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.02] text-on-surface tracking-tight mb-8">
              A FOR ART
            </h1>

            <p className="font-headline text-2xl sm:text-3xl text-on-surface italic font-normal leading-snug mb-6 max-w-xl">
              A contemporary art space dedicated to thoughtful curation, spatial expression, and the intersection of art, perception, and human experience.
            </p>

            <p className="font-body text-base text-on-surface-variant max-w-xl mb-10 leading-relaxed font-normal">
              Rooted in three decades of unbroken fine arts practice, we conceive, curate, and install bespoke works that bridge raw material honesty—Belgian linen, natural earth pigments, intaglio archives, and spatial installations—with the living architecture of contemporary environments.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/artworks"
                className="bg-primary text-surface px-8 py-3.5 text-center font-body text-sm font-medium hover:bg-secondary transition-colors duration-200"
              >
                EXPLORE THE COLLECTION
              </Link>
              <Link
                href="/commissions/new"
                className="bg-transparent border border-outline text-on-surface px-8 py-3.5 text-center font-body text-sm font-medium hover:bg-surface-container-low hover:border-on-surface transition-colors duration-200"
              >
                DISCUSS A COMMISSION
              </Link>
            </div>
          </div>

          {/* Right Column: Museum-Grade Placement */}
          <div className="lg:col-span-5">
            <div className="bg-white p-4 md:p-6 border border-outline shadow-sm">
              <div className="relative overflow-hidden bg-surface-container aspect-[4/5]">
                <img
                  src="/works/1.jpg"
                  alt="Spatial Study No. 01 — Primordial Ground"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex justify-between items-baseline pt-2 border-t border-outline/50">
                <span className="font-headline text-lg italic text-on-surface">Spatial Study No. 01</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                  PRABAKARAN SWAMINATHAN
                </span>
              </div>
            </div>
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
          SECTION 03 — DISCOVER ART
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32" id="collection">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="font-mono text-xs text-on-surface-variant block mb-3 uppercase tracking-widest">
              03 // DISCOVER ART
            </span>
            <h2 className="font-headline text-3xl sm:text-5xl font-normal text-on-surface tracking-tight">
              Selected Artworks
            </h2>
          </div>
          <p className="font-body text-sm md:text-base text-on-surface-variant mt-4 md:mt-0 max-w-md leading-relaxed">
            Original paintings, contemporary artworks, abstract expressions, and experimental spatial works with documented provenance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredWorks.map((work) => (
            <article key={work.id} className="group flex flex-col justify-between">
              <div>
                <Link
                  href={`/artworks/${work.id}`}
                  className="block bg-white border border-outline p-3 mb-4 overflow-hidden relative shadow-sm"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low">
                    <img
                      src={(work as any).primary_image_url || (work as any).image_url || "/assets/entropy_art_complete.png"}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    {(work as any).artist_name || (work as any).artist?.name || "A FOR ART"} · {work.year || 2025}
                  </span>
                  <h3 className="font-headline text-xl text-on-surface group-hover:text-secondary transition-colors">
                    <Link href={`/artworks/${work.id}`}>{work.title}</Link>
                  </h3>
                  <p className="font-body text-xs text-on-surface-variant line-clamp-1">
                    {work.medium}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-outline flex items-center justify-between font-mono text-xs">
                <span className="text-secondary uppercase tracking-wider text-[11px] font-medium">
                  Curatorial Archive
                </span>
                <Link
                  href={`/artworks/${work.slug || work.id}`}
                  className="text-on-surface-variant hover:text-on-surface transition-colors inline-flex items-center space-x-1"
                >
                  <span>VIEW DETAILS</span>
                  <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/artworks"
            className="inline-flex items-center space-x-2 px-8 py-3.5 border border-on-surface text-on-surface hover:bg-on-surface hover:text-surface transition-all text-xs font-mono uppercase tracking-widest"
          >
            <span>VIEW COMPLETE CATALOGUE</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline"></div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04 — MURALS AND COMMISSIONS
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32" id="commissions">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="border border-outline bg-white p-4 shadow-sm">
              <div className="aspect-[4/5] overflow-hidden bg-surface-container">
                <img
                  src="/assets/entropy_art_triptych.png"
                  alt="Murals and Architectural Commissions"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[11px] text-on-surface-variant pt-2 border-t border-outline/40">
                <span>SITE-SPECIFIC INTERVENTION</span>
                <span>CORPORATE ATRIUM / 12 METRES</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block">
              04 // MURALS &amp; COMMISSIONS
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal tracking-tight">
              Art made for your space.
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              We collaborate directly with architects, interior designers, private estates, and corporate institutions to conceptualize and execute bespoke artistic interventions.
            </p>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Whether you require a custom monumental canvas commission, a multi-storey textured mural, or an immersive physical-digital installation, our studio guides each intervention from site survey and spatial maquette to final archival installation.
            </p>
            <div className="pt-4">
              <Link
                href="/commissions/new"
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors"
              >
                <span>DISCUSS A COMMISSION</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline"></div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05 — THE PEOPLE BEHIND A FOR ART
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32" id="people">
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-3">
            05 // THE DIRECTING PRACTICING BODY
          </span>
          <h2 className="font-headline text-3xl sm:text-5xl font-normal text-on-surface tracking-tight">
            The People Behind A FOR ART
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {leadership.map((leader) => (
            <div
              key={leader.name}
              className="bg-white border border-outline p-6 md:p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Portrait */}
                <div className="aspect-[4/5] overflow-hidden mb-6 bg-surface-container border border-outline/50">
                  <img
                    src={leader.portrait}
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary block mb-1">
                  {leader.role}
                </span>
                <h3 className="font-headline text-2xl text-on-surface font-medium mb-1">
                  {leader.name}
                </h3>
                <p className="font-mono text-[11px] text-on-surface-variant mb-4">
                  {leader.credentials}
                </p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  {leader.bio}
                </p>
                {leader.name === "Prabhakaran Swaminathan" && (
                  <Link
                    href="/artists/prabakaran-swaminathan"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface mb-6 transition-colors"
                  >
                    <span>View Documented Works (20)</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
                {leader.name === "Sutharth S. Prabakaran" && (
                  <Link
                    href="/artists/sutharth-prabakaran"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface mb-6 transition-colors"
                  >
                    <span>View Documented Works (15)</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
                {(leader.name.includes("Surweesh") || leader.name.includes("Suweesh")) && (
                  <Link
                    href="/artists/surweesh-prabakaran"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface mb-6 transition-colors"
                  >
                    <span>Curatorial Profile &amp; Research</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
              </div>

              <div className="pt-4 border-t border-outline">
                <blockquote className="font-headline text-sm italic text-on-surface leading-relaxed">
                  &ldquo;{leader.quote}&rdquo;
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline"></div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06 — INSTITUTIONAL PHILOSOPHY (Art, Ontology, Technology)
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32" id="institutional-philosophy">
        <div className="space-y-8">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block">
            06 // ART &amp; PHILOSOPHY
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
          SECTION 07 — CLOSING
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-36 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-4">
          07 // INVITATION
        </span>
        <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl italic font-normal text-on-surface tracking-tight mb-6">
          Make space for art.
        </h2>
        <p className="font-body text-base md:text-lg text-on-surface-variant max-w-lg mx-auto mb-10 leading-relaxed">
          Discover something meaningful. Bring it into your space.
        </p>
        <Link
          href="/artworks"
          className="inline-flex items-center space-x-3 px-10 py-4 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors"
        >
          <span>EXPLORE THE COLLECTION</span>
          <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}

