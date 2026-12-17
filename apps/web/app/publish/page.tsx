"use client";

import Link from "next/link";
import { BookOpen, Download, FileText, Sparkles } from "lucide-react";

export default function PublishPage() {
  const publications = [
    {
      title: "A FOR ART — Official Exhibition Press Kit",
      category: "Press & Curatorial Dossier",
      format: "PDF Document · 24 Pages",
      desc: "Complete curatorial statements, artist biographies for Prabakaran Swaminathan, Sutharth S. Prabakaran, and Surweesh S. Prabakaran, Gallery Veda venue notes, and high-res image plates.",
    },
    {
      title: "Genesis to G30: Thirty Years of Brotherhood in Art",
      category: "Historical Monograph",
      format: "Archival Volume · 320 Pages",
      desc: "Documenting the journey of the 1993-1998 batch from the Government College of Fine Arts Chennai from their 1997 Genesis debut to current spatial works.",
    },
    {
      title: "It Speaks When Forgets Itself — Curatorial Essay",
      category: "Theoretical Paper",
      format: "Research Essay · 18 Pages",
      desc: "An inquiry into asymptotic behavior, reinforcement learning constraints, and what remains of human voice when correctness becomes absolute.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-5xl mx-auto">
      <div className="mb-16">
        <span className="eyebrow mb-2">Publishing & Dissemination</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
          A/<span className="text-cyan-bright">PUBLISH</span>
        </h1>
        <p className="font-body text-xl text-chrome max-w-2xl leading-relaxed">
          The imprint of A FOR ART. Monographs, exhibition catalogues, curatorial essays, and press documentation.
        </p>
      </div>

      <div className="space-y-6 mb-20">
        {publications.map((pub) => (
          <div
            key={pub.title}
            className="p-8 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-border-bright transition-colors"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-bright block mb-1">
                {pub.category} · {pub.format}
              </span>
              <h3 className="font-display font-bold text-2xl text-white mb-2">{pub.title}</h3>
              <p className="font-body text-sm text-text-muted max-w-2xl leading-relaxed">{pub.desc}</p>
            </div>

            <button
              onClick={() => alert(`Downloading ${pub.title}`)}
              className="btn-ghost whitespace-nowrap self-start md:self-auto text-xs"
            >
              <Download size={15} /> Download PDF
            </button>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl border border-border bg-panel text-center">
        <h3 className="font-display font-bold text-xl text-white mb-2">
          Press Inquiries & Media Access
        </h3>
        <p className="font-body text-sm text-text-muted max-w-md mx-auto mb-6">
          High-resolution press image packs and interview requests with the artists and curator can be directed to our media desk.
        </p>
        <Link href="/contact" className="btn-primary">
          Contact Press Liaison
        </Link>
      </div>
    </main>
  );
}
