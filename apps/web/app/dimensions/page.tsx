import Link from "next/link";
import { Sparkles, ArrowRight, Layers, Eye, Compass, Cpu } from "lucide-react";

export default function DimensionsPage() {
  const dimensions = [
    {
      icon: <Layers size={24} className="text-cyan-bright" />,
      title: "The Material Dimension",
      desc: "Oil, natural carbon, Belgian linen, aged teak timber, cold-forged steel, and synthetic stone. The physical gravity of matter resisting pure simulation.",
    },
    {
      icon: <Compass size={24} className="text-purple-bright" />,
      title: "The Spatial Dimension",
      desc: "Murals, room-scale installations, and wall placements. Art is not a detached square; it transforms the acoustics and psychology of the room it inhabits.",
    },
    {
      icon: <Cpu size={24} className="text-cyan-bright" />,
      title: "The Algorithmic Dimension",
      desc: "Reinforcement learning manifolds, entropy vector maps, and generative policy systems. Algorithms treated as mirrors to human cognitive error.",
    },
    {
      icon: <Eye size={24} className="text-chrome" />,
      title: "The Temporal Dimension",
      desc: "Thirty years of unbroken practice spanning 1997 Genesis to 2026 Gallery Veda. How a body of work slows down 2X digital acceleration to 1X presence.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="mb-16">
        <span className="eyebrow mb-2">Philosophical Topology</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-6">
          The Four <span className="text-cyan-bright">Dimensions</span>
        </h1>
        <p className="font-body text-xl text-chrome max-w-2xl">
          A FOR ART maps creative practice across four interrelated dimensional planes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {dimensions.map((d) => (
          <div key={d.title} className="p-8 rounded-2xl border border-border bg-card flex flex-col justify-between hover:border-cyan/40 transition-colors">
            <div>
              <div className="mb-6">{d.icon}</div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">{d.title}</h3>
              <p className="font-body text-sm text-text-muted leading-relaxed">{d.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-12 border-t border-border">
        <Link href="/commissions/new" className="btn-primary">
          Inquire About Custom Dimensions
        </Link>
      </div>
    </main>
  );
}

