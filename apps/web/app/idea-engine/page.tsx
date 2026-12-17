"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, RefreshCw, ArrowRight } from "lucide-react";

export default function IdeaEnginePage() {
  const conceptualCoordinates = [
    {
      theme: "Entropy & Memory",
      prompt: "Can machine residue behave like human grief?",
      artRef: "Neural Echo 01",
      slug: "neural-particle-field-04",
    },
    {
      theme: "Flesh & Carbon",
      prompt: "Digging the soil was the earliest tenderness: hiding our dead from hunger.",
      artRef: "Choice of Grave (Coffin)",
      slug: "choice-of-grave-coffin",
    },
    {
      theme: "Temporal Deceleration",
      prompt: "In a world accelerating at 2X, can art return perception to 1X?",
      artRef: "Synaptic Cathedral",
      slug: "synaptic-cathedral",
    },
    {
      theme: "Asymptotic Speech",
      prompt: "Expression does not survive optimization. An intelligence without permission to fail.",
      artRef: "It Speaks When Forgets Itself",
      slug: "it-speaks-when-forgets-itself",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const cycleIdea = () => {
    setCurrentIndex((prev) => (prev + 1) % conceptualCoordinates.length);
  };

  const current = conceptualCoordinates[currentIndex];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-5xl mx-auto flex flex-col justify-between">
      <div className="mb-12">
        <span className="eyebrow mb-2">Conceptual Generator</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
          The <span className="text-cyan-bright">Idea Engine</span>
        </h1>
        <p className="font-body text-base text-text-muted max-w-xl">
          An interactive conceptual matrix traversing the philosophical premises of A FOR ART.
        </p>
      </div>

      {/* Interactive Concept Stage */}
      <div className="p-10 md:p-16 rounded-2xl border border-cyan/40 bg-card relative overflow-hidden shadow-2xl my-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-bright">
            Coordinate 0{currentIndex + 1} // {current.theme}
          </span>
          <button
            onClick={cycleIdea}
            className="flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-white transition-colors"
          >
            <RefreshCw size={14} /> Next Thought
          </button>
        </div>

        <blockquote className="font-display font-bold text-2xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-10 leading-snug">
          &ldquo;{current.prompt}&rdquo;
        </blockquote>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border font-mono text-xs">
          <span className="text-text-muted">
            Manifested in: <strong className="text-white">{current.artRef}</strong>
          </span>
          <Link
            href={`/artworks/${current.slug}`}
            className="inline-flex items-center gap-1 text-cyan-bright hover:underline"
          >
            Inspect Artwork Record <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="mt-16 text-center">
        <button onClick={cycleIdea} className="btn-primary">
          <Sparkles size={16} /> Re-Calculate Conceptual Coordinate
        </button>
      </div>
    </main>
  );
}

