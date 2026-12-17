import Link from "next/link";
import { Compass, Sparkles, Building2, Paintbrush, ArrowRight } from "lucide-react";

export default function SpacePage() {
  const capabilities = [
    {
      icon: <Paintbrush size={24} className="text-cyan-bright" />,
      title: "Architectural Wall Murals",
      desc: "Large-scale monumental murals executed directly on residential, commercial, or institutional wall surfaces using carbonized pigments, mineral stains, and weather-resistant sealants.",
    },
    {
      icon: <Building2 size={24} className="text-purple-bright" />,
      title: "Corporate & Hospitality Spatial Curation",
      desc: "Comprehensive art advisory, custom commission programs, and spatial lighting integration for corporate headquarters, boutique hotels, and luxury private residences.",
    },
    {
      icon: <Sparkles size={24} className="text-chrome" />,
      title: "Gallery Veda Institutional Space",
      desc: "Our primary physical venue in Nungambakkam, Chennai, offering private previews, collector salons, and interdisciplinary exhibitions.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="mb-16">
        <span className="eyebrow mb-2">Spatial Architecture</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
          A/<span className="text-cyan-bright">SPACE</span>
        </h1>
        <p className="font-body text-xl text-chrome max-w-2xl leading-relaxed">
          Where art meets the rooms people inhabit. Spatial installations, architectural wall murals, and curatorial interventions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {capabilities.map((c) => (
          <div key={c.title} className="p-8 rounded-2xl border border-border bg-card flex flex-col justify-between hover:border-cyan/40 transition-colors">
            <div>
              <div className="mb-6">{c.icon}</div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">{c.title}</h3>
              <p className="font-body text-sm text-text-muted leading-relaxed">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-10 rounded-2xl border border-cyan/40 bg-gradient-to-r from-card via-void to-card flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-display font-bold text-2xl text-white mb-2">
            Have a Space That Demands Art?
          </h3>
          <p className="font-body text-sm text-text-muted max-w-lg">
            Submit your room dimensions and photographs to receive a tailored spatial proposal and mockups from our artists.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/commissions/new" className="btn-primary">
            Commission a Mural
          </Link>
          <Link href="/artworks" className="btn-ghost">
            Explore Artworks
          </Link>
        </div>
      </div>
    </main>
  );
}

