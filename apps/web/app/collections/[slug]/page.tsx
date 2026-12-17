"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import ProductCard from "../../../components/ProductCard";
import { Collection, Artwork } from "../../../types";
import { api } from "../../../lib/api";

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [collection, setCollection] = useState<Collection | null>(null);
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        if (!slug) return;
        setLoading(true);
        const [collData, artData] = await Promise.all([
          api.getCollection(slug),
          api.getCollectionArtworks(slug),
        ]);
        setCollection(collData);
        setArtworks(artData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 flex items-center justify-center font-mono text-sm text-cyan-bright">
        Loading collection...
      </main>
    );
  }

  if (!collection) {
    return (
      <main className="min-h-screen pt-36 pb-20 px-6 max-w-xl mx-auto text-center">
        <h1 className="font-display font-bold text-3xl text-white mb-4">Collection Not Found</h1>
        <Link href="/collections" className="btn-primary">
          View All Collections
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      <Link
        href="/collections"
        className="inline-flex items-center gap-2 font-mono text-xs text-text-muted hover:text-white uppercase tracking-wider mb-8"
      >
        <ArrowLeft size={14} /> Back to Collections
      </Link>

      {/* Hero */}
      <div className="relative rounded-2xl border border-border overflow-hidden min-h-[380px] flex items-end p-8 md:p-14 mb-16 shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={collection.cover_image_url}
          alt={collection.title}
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        />
        <div className="relative z-10 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-bright block mb-2">
            Curated Exhibition Drop
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-3">
            {collection.title}
          </h1>
          <p className="font-body text-lg text-chrome leading-relaxed">{collection.tagline}</p>
        </div>
      </div>

      {/* Curatorial Essay */}
      <div className="p-8 md:p-12 rounded-2xl border border-border bg-panel mb-20 max-w-4xl">
        <span className="eyebrow mb-3">Curatorial Essay</span>
        <p className="font-body text-base text-text-secondary leading-relaxed whitespace-pre-line">
          {collection.curatorial_essay}
        </p>
      </div>

      {/* Artworks */}
      <div>
        <h3 className="font-display font-black text-3xl uppercase tracking-tight text-white mb-8">
          Artifacts in this Drop
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {artworks.map((art) => (
            <ProductCard key={art.id} artwork={art} />
          ))}
        </div>
      </div>
    </main>
  );
}

