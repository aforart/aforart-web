"use client";

import { useEffect, useState } from "react";
import ArtistCard from "../../components/ArtistCard";
import { Artist } from "../../types";
import { api } from "../../lib/api";
import {
  PRABAKARAN_ARTIST_PROFILE,
  SUTHARTH_ARTIST_PROFILE,
  SURWEESH_ARTIST_PROFILE,
} from "../../lib/curatedWorks";

const DEFAULT_AUTHORS: Artist[] = [
  PRABAKARAN_ARTIST_PROFILE,
  SUTHARTH_ARTIST_PROFILE,
  SURWEESH_ARTIST_PROFILE,
];

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>(DEFAULT_AUTHORS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getArtists();
        if (data && data.length > 0) {
          setArtists(data);
        } else {
          setArtists(DEFAULT_AUTHORS);
        }
      } catch (err) {
        setArtists(DEFAULT_AUTHORS);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-surface text-on-surface selection:bg-on-surface selection:text-surface">
      <div className="mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
          CREATOR ECOSYSTEM
        </span>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl text-on-surface font-normal tracking-tight mb-4 leading-tight">
          Cultural <span className="italic">Authors</span>
        </h1>
        <p className="font-body text-base text-on-surface-variant max-w-2xl leading-relaxed">
          Practicing bodies spanning fine arts, cinema, spatial installations, and computational research from the Government College of Arts and Crafts, Chennai, collaborating with interdisciplinary theorists.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </main>
  );
}
