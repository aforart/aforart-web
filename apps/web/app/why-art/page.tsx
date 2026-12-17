import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function WhyArtPage() {
  const pillars = [
    {
      num: "01",
      title: "From Memorization to Intuition",
      body: "Institutional education teaches children 'A for Apple' — training the mind in static recall and standardized compliance. A FOR ART transforms this premise into 'A for Art', reclaiming creativity as the primary dialect through which reality is perceived, questioned, and constructed.",
    },
    {
      num: "02",
      title: "Art as a Way of Life, Not a Method",
      body: "A method follows rules; life does not. Art, like life, exists beyond fixed structures — it is freedom. There is no obligation either to record or to ignore tradition. What is considered modern today may become tradition tomorrow. Let tradition remain tradition, and let art remain unrestricted inquiry.",
    },
    {
      num: "03",
      title: "The Unoptimizable Human Signal",
      body: "In an era where generative models can produce hyper-real simulation instantly, correctness is no longer scarce. What is scarce is the impulse to speak into error, to make something simply to insist on one's existence, and to witness another mind without commercial optimization.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-5xl mx-auto">
      <div className="mb-16">
        <span className="eyebrow mb-2">The Founding Premise</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-6">
          Why <span className="text-cyan-bright">Art?</span>
        </h1>
        <p className="font-body text-xl text-chrome leading-relaxed max-w-3xl">
          What is art before it is named, categorized, certified, or institutionalized?
        </p>
      </div>

      <div className="space-y-12 mb-20">
        {pillars.map((p) => (
          <div key={p.num} className="p-8 md:p-12 rounded-2xl border border-border bg-card relative overflow-hidden">
            <span className="font-display font-black text-6xl text-white/10 absolute top-6 right-8">
              {p.num}
            </span>
            <h3 className="font-display font-bold text-2xl text-white mb-4 relative z-10">
              {p.title}
            </h3>
            <p className="font-body text-base text-text-muted leading-relaxed relative z-10 max-w-2xl">
              {p.body}
            </p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl border border-cyan/40 bg-gradient-to-r from-card to-void flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-display font-bold text-xl text-white mb-1">
            Experience the Living Artworks
          </h4>
          <p className="font-mono text-xs text-text-muted">
            Inspect our original catalogue or visualize works in your space.
          </p>
        </div>
        <Link href="/artworks" className="btn-primary whitespace-nowrap">
          Browse Marketplace <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}

