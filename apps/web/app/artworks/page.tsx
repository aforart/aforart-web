"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Search, Filter } from "lucide-react";
import { Artwork } from "../../types";
import { api } from "../../lib/api";
import { ALL_CURATED_WORKS, PRABAKARAN_ARTWORKS, SUTHARTH_ARTWORKS } from "../../lib/curatedWorks";

export default function ArtworksPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Prabhakaran Swaminathan",
    "Sutharth S. Prabakaran",
  ];

  useEffect(() => {
    async function fetchArtworks() {
      try {
        setLoading(true);
        const data = await api.getArtworks({
          category:
            selectedCategory === "All" || selectedCategory === "All Works"
              ? undefined
              : selectedCategory,
          search: search || undefined,
        });
        if (data && data.length > 0) {
          setArtworks(data);
        } else {
          setArtworks(ALL_CURATED_WORKS);
        }
      } catch (err) {
        setArtworks(ALL_CURATED_WORKS);
      } finally {
        setLoading(false);
      }
    }
    fetchArtworks();
  }, [selectedCategory, search]);

  const displayedArtworks = useMemo(() => {
    let list = artworks.length > 0 ? artworks : ALL_CURATED_WORKS;

    if (
      selectedCategory.includes("Prabakaran") ||
      selectedCategory.includes("Prabhakaran")
    ) {
      list = list.filter(
        (a) =>
          (a.artist_name?.includes("Prabakaran") ||
            a.artist_name?.includes("Prabhakaran")) &&
          !a.artist_name?.includes("Sutharth")
      );
    } else if (selectedCategory.includes("Sutharth")) {
      list = list.filter((a) => a.artist_name?.includes("Sutharth"));
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.artist_name?.toLowerCase().includes(q) ||
          a.medium?.toLowerCase().includes(q) ||
          a.concept?.toLowerCase().includes(q)
      );
    }

    return list;
  }, [artworks, selectedCategory, search]);

  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-24 bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      {/* ── HEADER & INTRODUCTION SECTION ── */}
      <section className="max-w-4xl space-y-6">
        <div className="inline-flex items-center space-x-2">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant">
            A FOR ART / ARCHIVE COLLECTION
          </span>
          <span className="h-1 w-1 rounded-full bg-outline"></span>
          <span className="font-mono text-xs text-secondary font-medium">
            35 CATALOGUED WORKS // PRABAKARAN SWAMINATHAN &amp; SUTHARTH S. PRABAKARAN
          </span>
        </div>

        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal">
          The Art Collection.
        </h1>

        <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed max-w-2xl font-light">
          A curated survey of contemporary painting, monumental sculpture, and spatial interventions by Prabhakaran Swaminathan and Sutharth S. Prabakaran.
        </p>

        {/* Editorial Metadata Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-4 font-mono text-xs text-on-surface-variant/80">
          <span>{displayedArtworks.length} Documented Works</span>
          <span className="text-outline">/</span>
          <span>Prabakaran Swaminathan (20)</span>
          <span className="text-outline">/</span>
          <span>Sutharth S. Prabakaran (15)</span>
          <span className="text-outline">/</span>
          <span className="text-secondary bg-surface-container px-2 py-0.5">
            Archival Acquisition Open
          </span>
        </div>
      </section>

      {/* ── COMPACT FILTER & SEARCH BAR ── */}
      <section className="mt-12 md:mt-16 pt-6 pb-4 border-t border-b border-outline flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-mono text-xs px-3.5 py-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-primary text-surface font-medium"
                    : "text-on-surface-variant hover:text-on-surface bg-white border border-outline"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search title, artist, medium..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="font-mono text-xs pl-8 pr-4 py-1.5 border border-outline bg-white text-on-surface focus:outline-none focus:border-on-surface w-64"
            />
            <Search size={13} className="absolute left-2.5 top-2.5 text-on-surface-variant" />
          </div>
        </div>
      </section>

      {/* ── ARTWORKS CATALOG GRID ── */}
      <section className="mt-12 md:mt-16">
        {displayedArtworks.length === 0 ? (
          <div className="py-24 text-center border border-outline bg-white p-12">
            <h3 className="font-headline text-2xl text-on-surface font-normal mb-2">No Artworks Match Your Query</h3>
            <p className="font-body text-sm text-on-surface-variant mb-6">
              Clear your search term or select another category filter to explore the collection.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="px-6 py-2.5 bg-primary text-surface font-mono text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 items-start">
            {displayedArtworks.map((item) => (
              <article key={item.id} className="group flex flex-col bg-white border border-outline shadow-sm">
                <Link
                  href={`/artworks/${item.slug || item.id}`}
                  className="bg-surface-container-low p-6 md:p-8 border-b border-outline transition-all duration-300 group-hover:border-on-surface-variant/40 block"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-surface-container flex items-center justify-center relative">
                    <img
                      src={item.primary_image_url}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-surface/95 text-on-surface font-mono text-[10px] px-2 py-0.5 border border-outline">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="bg-surface/95 text-secondary font-mono text-[10px] px-2 py-0.5 border border-outline font-medium">
                        {item.availability === "available" ? "Curatorial Archive" : "Acquired"}
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="p-6 flex flex-col space-y-3 flex-grow justify-between">
                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h2 className="font-headline text-xl text-on-surface group-hover:text-secondary transition-colors font-normal">
                        <Link href={`/artworks/${item.slug || item.id}`}>{item.title}</Link>
                      </h2>
                      <span className="font-mono text-xs text-on-surface-variant">{item.year}</span>
                    </div>
                    <p className="font-body text-xs uppercase tracking-wider text-secondary font-medium">
                      {item.artist_name}
                    </p>
                    <p className="font-mono text-xs text-on-surface-variant mt-1.5">
                      {item.medium} · {item.dimensions}
                    </p>
                    {item.concept && (
                      <p className="font-body text-xs text-on-surface-variant/90 line-clamp-2 mt-2 italic">
                        &ldquo;{item.concept}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-outline flex items-center justify-between">
                    <Link
                      href={`/artworks/${item.slug || item.id}`}
                      className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface transition-colors"
                    >
                      <span>Acquisition Dossier</span>
                      <ArrowRight size={12} />
                    </Link>
                    <Link
                      href="/contact"
                      className="font-mono text-xs text-on-surface-variant hover:text-on-surface"
                    >
                      Inquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ── ARTIST DUAL SPOTLIGHT ── */}
      <section className="mt-28 md:mt-36 pt-16 border-t border-outline">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prabakaran Swaminathan Card */}
          <div className="p-8 md:p-10 border border-outline bg-white shadow-sm flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-surface-container mb-6 border border-outline/50">
                <img
                  src="/works/prabakaran/20.jpg"
                  alt="Works by Prabakaran Swaminathan"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-1">
                FOUNDER &amp; ARTIST // 20 CATALOGUED WORKS
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-normal mb-2">
                Prabhakaran Swaminathan
              </h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-6">
                Contemporary multidisciplinary artist, writer and poet from Chennai. Chennai College of Painting (1993), Tamil State Fine Arts Academy Award (1998), and foundational member of the Genesis artist collective.
              </p>
            </div>
            <Link
              href="/artists/prabakaran-swaminathan"
              className="inline-flex items-center space-x-2 font-mono text-xs uppercase tracking-wider text-secondary hover:text-on-surface transition-colors pt-4 border-t border-outline"
            >
              <span>Explore Prabhakaran&apos;s Oeuvre ({PRABAKARAN_ARTWORKS.length} Works)</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Sutharth S. Prabakaran Card */}
          <div className="p-8 md:p-10 border border-outline bg-white shadow-sm flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-surface-container mb-6 border border-outline/50">
                <img
                  src="/works/sutharth/su-24.jpg"
                  alt="Works by Sutharth S. Prabakaran"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-1">
                CONTEMPORARY ARTIST // 15 CATALOGUED WORKS
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-normal mb-2">
                Sutharth S. Prabakaran
              </h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-6">
                Multidisciplinary contemporary practice investigating temporal retardation (1X in a 2X world), monolithic aluminum casting, lost-wax bronze, and brutalist spatial memory.
              </p>
            </div>
            <Link
              href="/artists/sutharth-prabakaran"
              className="inline-flex items-center space-x-2 font-mono text-xs uppercase tracking-wider text-secondary hover:text-on-surface transition-colors pt-4 border-t border-outline"
            >
              <span>Explore Sutharth&apos;s Oeuvre ({SUTHARTH_ARTWORKS.length} Works)</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── COMMISSIONS BRIEF BANNER ── */}
      <section className="mt-20 pt-12 border-t border-outline flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h4 className="font-headline text-2xl text-on-surface">Curated Commissions &amp; Bespoke Murals</h4>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Prabakaran Swaminathan and Sutharth S. Prabakaran collaborate directly with architects and patrons worldwide.
          </p>
        </div>
        <Link
          href="/commissions/new"
          className="inline-flex items-center space-x-2 font-mono text-xs uppercase tracking-wider text-on-surface hover:text-secondary border-b border-on-surface pb-1 transition-colors"
        >
          <span>Request Advisory Brief</span>
          <ArrowRight size={13} />
        </Link>
      </section>
    </main>
  );
}
