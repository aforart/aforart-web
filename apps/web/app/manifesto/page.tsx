import Link from "next/link";
import { Zap, Sparkles } from "lucide-react";

export default function ManifestoPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-4xl mx-auto">
      <div className="mb-16 text-center">
        <span className="eyebrow mb-3">Foundational Declaration</span>
        <h1 className="font-display font-black text-5xl sm:text-7xl uppercase tracking-tight text-white mb-6">
          The <span className="text-cyan-bright">Manifesto</span>
        </h1>
        <p className="font-mono text-xs text-text-dim tracking-widest uppercase">
          // ISSUED AT GALLERY VEDA, CHENNAI ─ JANUARY 2026
        </p>
      </div>

      <div className="space-y-12 font-body text-base md:text-lg text-text-secondary leading-relaxed p-8 md:p-14 rounded-2xl border border-border bg-card shadow-2xl mb-16">
        <p className="font-display font-bold text-2xl md:text-3xl uppercase text-white leading-snug">
          We are artists who use machines as mirrors.<br />
          We are philosophers who use code as language.<br />
          We are humans who refuse to be optimized.
        </p>

        <p>
          We were taught to remember. From our earliest childhood schooling, we were handed &ldquo;A for Apple&rdquo; — a symbol of rote memorization, standardized compliance, and answers provided before questions could even form.
        </p>

        <p>
          We chose to imagine. We transform &ldquo;A for Apple&rdquo; into &ldquo;A for Art&rdquo;, positioning creativity not as an ornamental luxury or post-industrial indulgence, but as the foundational language of human learning, perception, and survival.
        </p>

        <p>
          A method follows rules; life does not. Art, like life, exists beyond fixed structures — it is freedom. We stand with no obligation either to record or to ignore the soil, the smell, the tradition, or the environment. What is considered modern today may become tradition tomorrow. Let tradition remain tradition, and let art remain unrestricted inquiry.
        </p>

        <p>
          In an epoch of accelerating algorithmic synthesis, correctness has become trivial. Beauty can be sampled. But meaning cannot be simulated. The impulse to make — to leave a mark in wood, carbon, steel, and light — remains the definitive human signal.
        </p>
      </div>

      <div className="text-center">
        <Link href="/commissions/new" className="btn-primary">
          <Zap size={16} /> Join the Movement & Commission a Work
        </Link>
      </div>
    </main>
  );
}

