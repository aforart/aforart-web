import Link from "next/link";
import { Shield, Key, FileCheck, ArrowRight } from "lucide-react";

export default function IPPage() {
  const frameworks = [
    {
      title: "Authenticity Ledger & Physical Certificates",
      desc: "Every original painting, sculpture, and limited edition is accompanied by a tamper-evident physical Certificate of Authenticity signed by both the artist and curator, cross-referenced with our internal cryptographic ledger.",
    },
    {
      title: "Art Licensing & Spatial Rights",
      desc: "We manage licensing of visual assets for architectural facades, luxury hospitality interiors, cinematic productions, and high-fashion collaborations with strict fidelity controls.",
    },
    {
      title: "Algorithmic IP & Synthetic Manifolds",
      desc: "Our neural algorithms, policy models, and entropy transformation code are maintained as proprietary institutional research, ensuring distinct provenance for all generative editions.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-5xl mx-auto">
      <div className="mb-16">
        <span className="eyebrow mb-2">Governance & Provenance</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
          A/<span className="text-cyan-bright">IP</span>
        </h1>
        <p className="font-body text-xl text-chrome max-w-2xl leading-relaxed">
          The intellectual property, licensing, and cryptographic provenance framework of A FOR ART.
        </p>
      </div>

      <div className="space-y-6 mb-20">
        {frameworks.map((f) => (
          <div key={f.title} className="p-8 rounded-2xl border border-border bg-card">
            <h3 className="font-display font-bold text-2xl text-white mb-2">{f.title}</h3>
            <p className="font-body text-sm text-text-muted leading-relaxed max-w-2xl">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl border border-cyan/40 bg-card flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-display font-bold text-xl text-white mb-1">
            Licensing & Partnership Inquiries
          </h4>
          <p className="font-mono text-xs text-text-muted">
            Direct institutional and commercial partnership proposals to our legal desk.
          </p>
        </div>
        <Link href="/contact" className="btn-primary whitespace-nowrap">
          Inquire with A/IP Desk <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}

