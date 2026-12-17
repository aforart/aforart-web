"use client";

import { useEffect, useState } from "react";
import CollectionCard from "../../components/CollectionCard";
import { Collection } from "../../types";
import { api } from "../../lib/api";

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getCollections();
        setCollections(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-14">
        <span className="eyebrow mb-2">Curatorial Cycles</span>
        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white mb-4">
          Institutional <span className="text-cyan-bright">Collections</span>
        </h1>
        <p className="font-body text-base text-text-muted max-w-2xl leading-relaxed">
          Curated thematic bodies of work assembled into deliberate exhibition cycles, uniting fine arts with algorithmic research.
        </p>
      </div>

      {loading ? (
        <div className="py-24 text-center font-mono text-sm text-cyan-bright">
          Loading curated collections...
        </div>
      ) : (
        <div className="grid grid-cols-6 gap-6">
          {collections.map((coll, idx) => (
            <CollectionCard key={coll.id} collection={coll} index={idx} />
          ))}
        </div>
      )}
    </main>
  );
}

