import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  const leadership = [
    {
      role: "Founder & Artist",
      name: "Prabhakaran Swaminathan",
      credentials: "Chennai College of Painting (1993) · Tamil State Fine Arts Academy Award (1998)",
      portrait: "/assets/entropy_portrait_1762595028.png",
      bio: "Prabhakaran Swaminathan is a contemporary multidisciplinary artist, writer and a poet from Chennai. He joined the Chennai College of Painting in 1993 and received the Tamil State Fine Arts Academy Award in 1998. A key member of the Genesis artist collective, he explores contemporary expression through painting, mixed media, and exhibition curation.",
      quote: "Art is a way of life, not a method. A method follows rules; life does not. Art exists beyond fixed structures — it is freedom.",
    },
    {
      role: "Contemporary Artist",
      name: "Sutharth S. Prabakaran",
      credentials: "BFA, College of Fine Arts and Crafts, Chennai",
      portrait: "/assets/entropy_portrait_1762595033.png",
      bio: "Sutharth S. Prabakaran was born and raised in Chennai in an artistic environment that nurtured curiosity and experimental contemporary thought. His multidisciplinary practice moves across sculpture, digital art, video installation, short films, and experimental performance theatre. Notable showcases include the Neelam Art Festival at Lalit Kala Akademi and cultural forums across India.",
      quote: "Living in 2k generation, life is fast forwarded in 2X. I feel my work of art should try to make it 1.5X or best to 1X for a band of time.",
    },
    {
      role: "Curator & Research Lead",
      name: "Surweesh S. Prabakaran",
      credentials: "AIML Researcher & Interdisciplinary Curator",
      portrait: "/assets/entropy_portrait_1762595038.png",
      bio: "Surweesh S. Prabakaran operates at the intersection of Art, Science, and Technology. Raised in an art-rooted family, he learned early that expression is never merely an output — it is a reflection of what we absorb and silently carry within. As an AI researcher, he is drawn to how ideas form, investigating reinforcement learning systems, asymptotic behavior, and the boundaries between human meaning and algorithmic optimization.",
      quote: "Expression does not survive optimization. And when correctness becomes absolute, voice diminishes. What is art before it is named, categorized, or institutionalized?",
    },
  ];

  return (
    <main className="min-h-screen bg-surface text-on-surface pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto selection:bg-on-surface selection:text-surface">
      {/* ── 01. The Institution Hero ── */}
      <section className="mb-20 md:mb-28 max-w-4xl">
        <div className="flex items-center space-x-2 mb-4 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
          <span className="w-1.5 h-1.5 bg-primary"></span>
          <span>A FOR ART</span>
        </div>
        <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-normal text-on-surface tracking-tight mb-8 leading-[1.05]">
          A for Apple to <span className="italic">A FOR ART</span>
        </h1>
        <p className="font-headline text-2xl sm:text-3xl text-on-surface italic font-normal mb-6 leading-snug">
          We were taught to remember. We chose to imagine.
        </p>
        <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-3xl">
          Rooted in three decades of fine arts practice and contemporary research, A FOR ART challenges conventional frameworks that stifle imagination. Operating across original paintings, sculptures, spatial installations, murals, and computational research, A FOR ART invites viewers to trace the creative process from assumption to intuition.
        </p>
      </section>

      {/* Hairline Divider */}
      <div className="border-t border-outline mb-20 md:mb-28"></div>

      {/* ── 02. Leadership Trio ── */}
      <section className="mb-20 md:mb-28">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
            LEADERSHIP &amp; CURATION
          </span>
          <h2 className="font-headline text-3xl sm:text-5xl font-normal text-on-surface tracking-tight">
            The Founding Practicing Body
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {leadership.map((leader) => (
            <div
              key={leader.name}
              className="p-8 bg-white border border-outline flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-surface-container border border-outline/50 mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={leader.portrait}
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <span className="font-mono text-[11px] text-secondary uppercase tracking-wider block mb-1">
                  {leader.role}
                </span>
                <h3 className="font-headline text-2xl text-on-surface font-medium mb-1">
                  {leader.name}
                </h3>
                <p className="font-mono text-[11px] text-on-surface-variant mb-4">
                  {leader.credentials}
                </p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  {leader.bio}
                </p>
                {leader.name === "Prabhakaran Swaminathan" && (
                  <Link
                    href="/artists/prabakaran-swaminathan"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface mb-6 transition-colors"
                  >
                    <span>View Documented Works (20)</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
                {leader.name === "Sutharth S. Prabakaran" && (
                  <Link
                    href="/artists/sutharth-prabakaran"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface mb-6 transition-colors"
                  >
                    <span>View Documented Works (15)</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
                {(leader.name.includes("Surweesh") || leader.name.includes("Suweesh")) && (
                  <Link
                    href="/artists/surweesh-prabakaran"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-secondary hover:text-on-surface mb-6 transition-colors"
                  >
                    <span>Curatorial Profile &amp; Research</span>
                    <ArrowRight size={12} />
                  </Link>
                )}
              </div>

              <blockquote className="p-4 border-t border-outline font-headline text-sm text-on-surface italic leading-relaxed">
                &ldquo;{leader.quote}&rdquo;
              </blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="border-t border-outline mb-16 md:mb-24"></div>

      {/* ── 03. Direct Collaboration CTA ── */}
      <section className="text-center py-12 max-w-2xl mx-auto">
        <h3 className="font-headline text-3xl sm:text-4xl font-normal text-on-surface mb-4">
          Engage with A FOR ART
        </h3>
        <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-8">
          Inquire about curatorial acquisitions, private viewings, or custom architectural spatial commissions.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/commissions/new"
            className="w-full sm:w-auto px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors inline-flex items-center justify-center space-x-2"
          >
            <span>Commission a Work</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-outline text-on-surface font-body text-sm font-medium hover:border-on-surface hover:bg-surface-container-low transition-all"
          >
            Curatorial Contact
          </Link>
        </div>
      </section>
    </main>
  );
}
