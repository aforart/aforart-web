import Link from "next/link";
import { Cpu, Sparkles, Terminal, Activity, ArrowRight } from "lucide-react";

export default function LabPage() {
  const experiments = [
    {
      title: "Asymptotic Behavior in Generative Systems",
      lead: "Surweesh S. Prabakaran",
      status: "Published Paper & Physical Installation",
      desc: "Investigating systems that endlessly approach coherence or emotional resolution without ever fully attaining it. How human correction shapes machine obedience into expressive error.",
    },
    {
      title: "Entropy Manifold Projection",
      lead: "A FOR ART Laboratory",
      status: "Active Research",
      desc: "Mapping discrete mathematical entropy states across high-dimensional manifolds to generate vector fields for archival pigment printing and architectural lighting scores.",
    },
    {
      title: "Neural Vision & Surface Pyrolysis",
      lead: "Prabakaran Swaminathan & Surweesh S. Prabakaran",
      status: "Material Experiment",
      desc: "Contrasting traditional wood carbonization (pyrolysis) with synthetic neural texture generation, exploring why biological charred carbon carries affective resonance that synthetic pixels lack.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="mb-16">
        <span className="eyebrow mb-2">Research & Theory</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
          A/<span className="text-cyan-bright">LAB</span>
        </h1>
        <p className="font-body text-xl text-chrome max-w-2xl leading-relaxed">
          The interdisciplinary laboratory bridging reinforcement learning, entropy mathematics, and fine art.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {experiments.map((exp) => (
          <div key={exp.title} className="p-8 rounded-2xl border border-border bg-card flex flex-col justify-between hover:border-cyan/40 transition-colors">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-bright mb-3">
                <Terminal size={12} /> {exp.status}
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">{exp.title}</h3>
              <p className="font-mono text-xs text-text-dim mb-4">Lead: {exp.lead}</p>
              <p className="font-body text-sm text-text-muted leading-relaxed">{exp.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl border border-border bg-panel flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-display font-bold text-xl text-white mb-1">
            Read Curatorial Research Papers
          </h4>
          <p className="font-mono text-xs text-text-muted">
            Download monographs and critical essays on machine cognition and perception.
          </p>
        </div>
        <Link href="/publish" className="btn-primary whitespace-nowrap">
          Access A/PUBLISH <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}

