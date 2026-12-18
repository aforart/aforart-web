"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  PRABAKARAN_ARTIST_PROFILE,
  PRABAKARAN_ARTWORKS,
  SUTHARTH_ARTIST_PROFILE,
  SUTHARTH_ARTWORKS,
} from "../lib/curatedWorks";

export default function GalleryView() {
  const profiles = [
    {
      role: "Founder & Artist",
      profile: PRABAKARAN_ARTIST_PROFILE,
      workCount: PRABAKARAN_ARTWORKS.length,
    },
    {
      role: "Contemporary Artist",
      profile: SUTHARTH_ARTIST_PROFILE,
      workCount: SUTHARTH_ARTWORKS.length,
    },
  ];

  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-24 bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      {/* ── HEADER & INTRODUCTION SECTION ── */}
      <section className="max-w-4xl space-y-6 mb-14 md:mb-16">
        <div className="inline-flex items-center space-x-2">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant">
            A FOR ART / GALLERY
          </span>
        </div>

        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal">
          The Gallery.
        </h1>

        <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed max-w-2xl font-light">
          Select an artist profile below to explore their monograph, curatorial details, and complete documented works.
        </p>
      </section>

      {/* ── TWO ARTIST PROFILES: LEFT PRABAKARAN, RIGHT SUTHARTH ── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {profiles.map(({ role, profile, workCount }) => (
          <Link
            key={profile.id}
            href={`/artists/${profile.slug}`}
            className="group p-8 md:p-10 border border-outline bg-white shadow-sm hover:border-on-surface transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden bg-surface-container mb-8 border border-outline/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.portrait_url || "/assets/profile_pics/prabakaran.jpeg"}
                  alt={profile.name}
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-500"
                />
              </div>

              <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-2 font-medium">
                {role}
              </span>

              <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal mb-2 group-hover:text-secondary transition-colors">
                {profile.name}
              </h2>

              <p className="font-mono text-xs text-on-surface-variant mb-5">
                {profile.credentials}
              </p>

              <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-6">
                {profile.bio}
              </p>

              {profile.statement && (
                <blockquote className="p-4 bg-surface border border-outline border-l-2 border-l-secondary font-headline text-sm text-on-surface italic leading-relaxed mb-6">
                  &ldquo;{profile.statement}&rdquo;
                </blockquote>
              )}
            </div>

            <div className="pt-5 border-t border-outline flex items-center justify-between font-mono text-xs uppercase tracking-wider text-secondary group-hover:text-on-surface transition-colors">
              <span>Explore Profile &amp; Works</span>
              <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </section>

      {/* ── COMMISSIONS BRIEF BANNER ── */}
      <section className="mt-20 pt-12 border-t border-outline flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h4 className="font-headline text-2xl text-on-surface">Curated Commissions &amp; Bespoke Murals</h4>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Prabhakaran Swaminathan and Sutharth S Prabakaran collaborate directly with architects and patrons worldwide.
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
