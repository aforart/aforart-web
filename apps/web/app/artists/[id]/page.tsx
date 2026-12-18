"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BadgeCheck, ArrowLeft, Mail, Phone, Calendar, ArrowRight } from "lucide-react";
import ProductCard from "../../../components/ProductCard";
import { Artist, Artwork } from "../../../types";
import { api } from "../../../lib/api";
import {
  PRABAKARAN_ARTIST_PROFILE,
  PRABAKARAN_ARTWORKS,
  SUTHARTH_ARTIST_PROFILE,
  SUTHARTH_ARTWORKS,
  SURWEESH_ARTIST_PROFILE,
} from "../../../lib/curatedWorks";

export default function ArtistProfilePage() {
  const params = useParams();
  const slugOrId = params?.id as string;

  const getInitialArtist = (id?: string) => {
    if (!id) return null;
    if (id.includes("prabakaran") && !id.includes("sutharth") && !id.includes("surweesh") && !id.includes("suweesh")) {
      return PRABAKARAN_ARTIST_PROFILE;
    }
    if (id.includes("sutharth")) {
      return SUTHARTH_ARTIST_PROFILE;
    }
    if (id.includes("surweesh") || id.includes("suweesh")) {
      return SURWEESH_ARTIST_PROFILE;
    }
    return null;
  };

  const getInitialArtworks = (id?: string) => {
    if (!id) return [];
    if (id.includes("sutharth")) {
      return SUTHARTH_ARTWORKS;
    }
    if (id.includes("prabakaran") && !id.includes("surweesh") && !id.includes("suweesh")) {
      return PRABAKARAN_ARTWORKS;
    }
    return [];
  };

  const initialArtist = getInitialArtist(slugOrId);
  const [artist, setArtist] = useState<Artist | null>(initialArtist);
  const [artworks, setArtworks] = useState<Artwork[]>(getInitialArtworks(slugOrId));
  const [loading, setLoading] = useState(!initialArtist);

  useEffect(() => {
    async function load() {
      if (!slugOrId) return;
      try {
        setLoading(true);
        if (
          slugOrId === "prabakaran-swaminathan" ||
          slugOrId === "prabakaran" ||
          slugOrId === "prabu" ||
          slugOrId === "prabu-mfa"
        ) {
          setArtist(PRABAKARAN_ARTIST_PROFILE);
          setArtworks(PRABAKARAN_ARTWORKS);
          setLoading(false);
          return;
        }

        if (
          slugOrId === "sutharth-prabakaran" ||
          slugOrId === "sutharth" ||
          slugOrId === "sutharth-s-prabakaran"
        ) {
          setArtist(SUTHARTH_ARTIST_PROFILE);
          setArtworks(SUTHARTH_ARTWORKS);
          setLoading(false);
          return;
        }

        if (
          slugOrId === "surweesh-prabakaran" ||
          slugOrId === "surweesh" ||
          slugOrId === "suweesh-prabakaran" ||
          slugOrId === "suweesh" ||
          slugOrId === "surweesh-s-prabakaran"
        ) {
          setArtist(SURWEESH_ARTIST_PROFILE);
          setArtworks([]);
          setLoading(false);
          return;
        }

        const [artistData, artData] = await Promise.all([
          api.getArtist(slugOrId),
          api.getArtistArtworks(slugOrId),
        ]);
        if (artistData) {
          setArtist(artistData);
          setArtworks(artData || []);
        } else {
          setArtist(PRABAKARAN_ARTIST_PROFILE);
          setArtworks(PRABAKARAN_ARTWORKS);
        }
      } catch (err) {
        setArtist(PRABAKARAN_ARTIST_PROFILE);
        setArtworks(PRABAKARAN_ARTWORKS);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slugOrId]);

  if (loading) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-xs text-on-surface-variant bg-surface">
        Retrieving artist monograph...
      </main>
    );
  }

  if (!artist) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 max-w-xl mx-auto text-center bg-surface text-on-surface">
        <h1 className="font-headline text-3xl font-normal text-on-surface mb-4">Artist Not Found</h1>
        <Link href="/about" className="px-8 py-3 bg-primary text-surface font-body text-sm">
          View Curatorial Body
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16 md:pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <Link
        href="/about"
        className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-on-surface uppercase tracking-wider mb-8 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Curatorial Body
      </Link>

      {/* Artist Monograph Stage */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start mb-20 p-8 md:p-12 border border-outline bg-white shadow-sm">
        <div className="md:col-span-4 aspect-[4/5] overflow-hidden bg-surface-container border border-outline/50 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={artist.portrait_url || "/assets/profile_pics/prabakaran.jpeg"}
            alt={artist.name}
            className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
          />
        </div>

        <div className="md:col-span-8 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-secondary uppercase tracking-widest mb-2 font-medium">
              <BadgeCheck size={14} />{" "}
              {artist.id.includes("surweesh") || artist.id.includes("suweesh")
                ? "Curator & Research Lead"
                : artist.id.includes("sutharth")
                ? "Contemporary Artist"
                : "Founder & Artist"}
            </div>

            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal tracking-tight mb-2 leading-tight">
              {artist.name}
            </h1>

            <p className="font-body text-base text-secondary font-medium mb-3">{artist.discipline}</p>
            <div className="inline-block px-3 py-1 border border-outline bg-surface font-mono text-xs text-on-surface-variant mb-6">
              {artist.credentials}
            </div>

            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-3xl mb-6">
              {artist.bio}
            </p>

            {artist.statement && (
              <blockquote className="p-4 bg-surface border border-outline border-l-2 border-l-secondary font-headline text-base text-on-surface italic leading-relaxed mb-6">
                &ldquo;{artist.statement}&rdquo;
              </blockquote>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-outline font-mono text-xs text-on-surface-variant">
            <span>{artist.followers_count.includes("Curator") ? artist.followers_count : `${artist.followers_count} Patrons & Institutional Acquisitions`}</span>
            <a
              href={`mailto:${artist.contact_email || "aforart.official@gmail.com"}`}
              className="flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors"
            >
              <Mail size={13} className="text-secondary" /> {artist.contact_email || "aforart.official@gmail.com"}
            </a>
            {artist.phone && (
              <span className="flex items-center gap-1.5 text-on-surface">
                <Phone size={13} className="text-secondary" /> {artist.phone}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Exhibitions & Curatorial History (for Sutharth & Surweesh) */}
      {artist.id !== "prabakaran-swaminathan" && artist.exhibitions && artist.exhibitions.length > 0 && (
        <section className="mb-20 p-8 border border-outline bg-white shadow-sm">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-4">
            CHRONOLOGY // EXHIBITIONS &amp; MILESTONES
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {artist.exhibitions.map((ex, i) => (
              <div key={i} className="p-4 bg-surface border border-outline">
                <span className="font-headline text-xl text-secondary block font-normal">{ex.year}</span>
                <strong className="font-body text-sm text-on-surface block mt-1">{ex.title}</strong>
                <span className="font-mono text-xs text-on-surface-variant block mt-1">{ex.venue}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Prabhakaran Swaminathan: Solo Exhibitions, Awards & Honors, International Exhibitions, Camps & Workshops */}
      {artist.id === "prabakaran-swaminathan" && (
        <section className="pt-2 space-y-12 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Solo Exhibitions */}
            <div className="p-8 bg-white border border-outline shadow-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-4 font-medium">
                01 // SOLO EXHIBITIONS
              </span>
              <div className="divide-y divide-outline">
                {[
                  { year: "2008", title: "Acquisition of Knowledge", venue: "Forum Art Gallery, Chennai" },
                  { year: "2007", title: "Silence", venue: "Ayya Art Gallery, Chennai" },
                  { year: "2006", title: "Search for Surface", venue: "Chennai" },
                ].map((item, i) => (
                  <div key={i} className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-6">
                    <span className="font-headline text-lg text-secondary shrink-0 w-16">{item.year}</span>
                    <div>
                      <p className="font-body text-sm font-medium text-on-surface">{item.title}</p>
                      <p className="font-mono text-xs text-on-surface-variant mt-0.5">{item.venue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards & Honors */}
            <div className="p-8 bg-white border border-outline shadow-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-4 font-medium">
                02 // AWARDS &amp; HONORS
              </span>
              <div className="divide-y divide-outline">
                {[
                  { year: "2020", title: "World Tamil Research Centre Award", venue: "Chennai" },
                  { year: "2014–16", title: "Junior Fellowship", venue: "Ministry of Culture, Government of India" },
                  { year: "2009", title: "Arnawaz Vasudev Charities Scholarship", venue: "Chennai" },
                  { year: "2006–07", title: "Lalit Kala Akademi Research Scholar", venue: "Lalit Kala Akademi" },
                  { year: "1998", title: "Tamil Nadu State Lalit Kala Akademi Award", venue: "Chennai" },
                ].map((item, i) => (
                  <div key={i} className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-6">
                    <span className="font-headline text-lg text-secondary shrink-0 w-20">{item.year}</span>
                    <div>
                      <p className="font-body text-sm font-medium text-on-surface">{item.title}</p>
                      <p className="font-mono text-xs text-on-surface-variant mt-0.5">{item.venue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* International Exhibitions */}
          <div className="p-8 bg-white border border-outline shadow-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-6 font-medium">
              03 // INTERNATIONAL EXHIBITIONS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Bharat Bhavan International Biennial", location: "India" },
                { title: "ADOGI Mini Print International Exhibition", location: "Barcelona, Spain" },
                { title: "L’Etang d’Art", location: "France" },
                { title: "Wingfield Arts & Music Festival", location: "England" },
              ].map((item, i) => (
                <div key={i} className="p-5 bg-surface border border-outline">
                  <strong className="font-body text-sm text-on-surface block leading-snug">{item.title}</strong>
                  <span className="font-mono text-xs text-on-surface-variant block mt-2">{item.location}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Camp & Workshops */}
          <div className="p-8 bg-white border border-outline shadow-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-6 font-medium">
              04 // CAMPS &amp; WORKSHOPS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-outline">
              {[
                { year: "2025", title: "“Varnabandham” National Art Fest – KG College", location: "Coimbatore" },
                { year: "2022", title: "International Cultural Jamboree – National Painters Camp", location: "Mangalore" },
                { year: "2019", title: "National Painting Camp – Lalit Kala Akademi, New Delhi", location: "Bangalore" },
                { year: "2013", title: "Regional Painters Camp", location: "Goa" },
                { year: "2013", title: "“Born to Win”", location: "Chennai" },
                { year: "2012", title: "“Alva’s Varna Virasat” – Alva Education Foundation", location: "D.K. Karnataka" },
                { year: "2007", title: "Regional Camp – South Zone Cultural Center at “DCS MAT”", location: "Kerala" },
                { year: "2006", title: "Inter State Camp – Kerala Lalith Kala Akademi", location: "Karaikudi, Tamil Nadu" },
                { year: "2006", title: "Safe Etching – Non-toxic Method Printmaking, Lalit Kala Akademi", location: "Chennai" },
                { year: "2003", title: "Chennai Traffic Police – Hotel Residency", location: "Chennai" },
                { year: "1998", title: "Nehru Yuva Kendra Sangathan", location: "Chennai" },
                { year: "1997", title: "Tamil Nadu State Lalit Kala Akademi", location: "Chennai" },
              ].map((item, i) => (
                <div key={i} className="py-4 border-b border-outline flex items-baseline gap-5">
                  <span className="font-headline text-lg text-secondary shrink-0 w-14">{item.year}</span>
                  <div>
                    <p className="font-body text-sm text-on-surface">{item.title}</p>
                    <p className="font-mono text-xs text-on-surface-variant mt-0.5">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {artworks.length > 0 ? (
        <section className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-10 pb-4 border-b border-outline">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-1 font-medium">
                DOCUMENTED OEUVRE
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal">
                Works by {artist.name}
              </h2>
            </div>
            <Link
              href="/commissions/new"
              className="inline-flex items-center space-x-1.5 font-mono text-xs uppercase tracking-wider text-secondary hover:text-on-surface transition-colors"
            >
              <span>Commission a Custom Mural</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {artworks.map((art) => (
              <ProductCard key={art.id} artwork={art} />
            ))}
          </div>
        </section>
      ) : (
        <section className="pt-6 space-y-12">
          <div className="pb-4 border-b border-outline">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-1 font-medium">
              CURATORIAL // RESEARCH AGENDA
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal">
              Curation, Systems &amp; Interdisciplinary Philosophy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border border-outline shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary block mb-2 font-medium">
                  01 // AI
                </span>
                <h3 className="font-headline text-xl text-on-surface font-medium mb-3">
                  Voice vs. Optimization
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Examining reinforcement learning systems, asymptotic behavior, and the boundaries where mathematical optimization flattens nuance — defending what resists compression.
                </p>
              </div>
            </div>

            <div className="p-8 bg-white border border-outline shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary block mb-2 font-medium">
                  02 // ART
                </span>
                <h3 className="font-headline text-xl text-on-surface font-medium mb-3">
                  Curatorial Practice &amp; Spatial Form
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Directing the art sanctuary of A FOR ART — curating spatial interventions, generational dialogues, and human expression as an irreplaceable counterweight to synthetic speed.
                </p>
              </div>
            </div>
          </div>

          {/* Curatorial Liaison Card */}
          <div className="p-8 md:p-12 border border-outline bg-white shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-2 font-medium">
                DIRECT CURATORIAL INQUIRIES
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-normal mb-2">
                Collaborate on Research &amp; Curation
              </h3>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                For exhibition curation, theoretical discourse, institutional writing, or academic inquiries, contact Surweesh S Prabakaran directly.
              </p>
            </div>
            <a
              href="mailto:surweeshsp@gmail.com"
              className="px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Mail size={15} />
              <span>surweeshsp@gmail.com</span>
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
