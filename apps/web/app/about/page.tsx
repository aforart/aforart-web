import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SURWEESH_ARTIST_PROFILE } from "../../lib/curatedWorks";

export default function AboutPage() {
  const philosophyPillars = [
    {
      num: "01 // ONTOLOGY",
      title: "From Memorization to Intuition",
      body: "In our formative years, education began with a formula: \"A for Apple\" — a symbol of rote memorization that flattened the infinite agency of human perception into an unquestioned label. A FOR ART inverts this foundation. We assert that A stands for ART: the primordial language through which ideas acquire physical form, objects acquire meaning, and consciousness interprets reality.",
    },
    {
      num: "02 // EXPERIENCE",
      title: "Art Is Not Simply Observed. It Is Experienced.",
      body: "A FOR ART investigates how ideas acquire form and how artistic expressions transform the spaces and experiences around us. We reject the notion that art belongs solely behind protective stanchions or inside speculative vaults — bridging raw material honesty with architectural dialogue and spatial immersion.",
    },
    {
      num: "03 // FREEDOM",
      title: "Art as a Way of Life, Not a Method",
      body: "A method follows rules; life does not. Art, like life, exists beyond fixed structures — it is freedom. There is no obligation either to record or to ignore tradition. What is considered modern today may become tradition tomorrow. Let tradition remain tradition, and let art remain unrestricted inquiry.",
    },
    {
      num: "04 // TECHNOLOGY",
      title: "The Unoptimizable Human Signal",
      body: "We believe ideas are the new raw material. In an era dominated by algorithmic speed and synthetic outputs, correctness has become trivial and beauty can be sampled — but meaning cannot be simulated. Human expression cannot survive through optimization alone; it requires material contemplation, creative friction, and space to breathe.",
    },
  ];

  return (
    <main className="min-h-screen bg-surface text-on-surface pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto selection:bg-on-surface selection:text-surface">
      {/* ── 01. Philosophy & Institutional Premise ── */}
      <section className="mb-20 md:mb-28 max-w-4xl">
        <div className="flex items-center space-x-2 mb-4 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
          <span className="w-1.5 h-1.5 bg-primary"></span>
          <span>A FOR ART // PHILOSOPHY &amp; ABOUT</span>
        </div>
        <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-normal text-on-surface tracking-tight mb-8 leading-[1.05]">
          A for Apple to <span className="italic">A FOR ART</span>
        </h1>
        <p className="font-headline text-2xl sm:text-3xl text-on-surface italic font-normal mb-6 leading-snug">
          We were taught to remember. We chose to imagine.
        </p>
        <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-3xl">
          Rooted in three decades of fine arts practice and contemporary computational inquiry, A FOR ART challenges conventional frameworks that stifle imagination — inviting viewers to trace the creative process from assumption to intuition.
        </p>
      </section>

      {/* ── 02. Philosophical Pillars ── */}
      <section className="mb-20 md:mb-28">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
            ART, ONTOLOGY &amp; TECHNOLOGY
          </span>
          <h2 className="font-headline text-3xl sm:text-5xl font-normal text-on-surface tracking-tight">
            The Philosophical Foundation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {philosophyPillars.map((pillar) => (
            <div
              key={pillar.num}
              className="p-8 bg-white border border-outline shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[11px] text-secondary uppercase tracking-wider block mb-3 font-medium">
                  {pillar.num}
                </span>
                <h3 className="font-headline text-2xl text-on-surface font-normal mb-4">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="border-t border-outline mb-20 md:mb-28"></div>

      {/* ── 03. Curatorial Direction (Curator Only) ── */}
      <section className="mb-20 md:mb-28 space-y-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-2">
            CURATORIAL DIRECTION &amp; RESEARCH
          </span>
          <h2 className="font-headline text-3xl sm:text-5xl font-normal text-on-surface tracking-tight">
            The Curator
          </h2>
        </div>

        {/* Curator Monograph Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start p-8 md:p-12 bg-white border border-outline shadow-sm">
          <div className="md:col-span-4 aspect-[4/5] overflow-hidden bg-surface-container border border-outline/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SURWEESH_ARTIST_PROFILE.portrait_url || "/assets/profile_pics/surweeshsp_puc.jpeg"}
              alt={SURWEESH_ARTIST_PROFILE.name}
              className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
            />
          </div>

          <div className="md:col-span-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-mono text-xs text-secondary uppercase tracking-widest block mb-2 font-medium">
                CURATOR &amp; RESEARCH LEAD
              </span>
              <h3 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal mb-2">
                {SURWEESH_ARTIST_PROFILE.name}
              </h3>
              <p className="font-mono text-xs text-on-surface-variant mb-5">
                {SURWEESH_ARTIST_PROFILE.credentials}
              </p>
              <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
                {SURWEESH_ARTIST_PROFILE.bio}
              </p>
              {SURWEESH_ARTIST_PROFILE.statement && (
                <blockquote className="p-4 bg-surface border border-outline border-l-2 border-l-secondary font-headline text-base text-on-surface italic leading-relaxed mb-4">
                  &ldquo;{SURWEESH_ARTIST_PROFILE.statement}&rdquo;
                </blockquote>
              )}
              {SURWEESH_ARTIST_PROFILE.manifesto && (
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {SURWEESH_ARTIST_PROFILE.manifesto}
                </p>
              )}
            </div>

            <div className="pt-6 border-t border-outline flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <Link
                href="/artists/surweesh-prabakaran"
                className="inline-flex items-center space-x-1.5 text-secondary hover:text-on-surface transition-colors uppercase tracking-wider"
              >
                <span>Full Curatorial Profile</span>
                <ArrowRight size={13} />
              </Link>
              <a
                href={`mailto:${SURWEESH_ARTIST_PROFILE.contact_email || "surweeshsp@gmail.com"}`}
                className="inline-flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors"
              >
                <Mail size={13} className="text-secondary" />
                <span>{SURWEESH_ARTIST_PROFILE.contact_email || "surweeshsp@gmail.com"}</span>
              </a>
            </div>
          </div>
        </div>

        {SURWEESH_ARTIST_PROFILE.exhibitions && SURWEESH_ARTIST_PROFILE.exhibitions.length > 0 && (
          <div className="p-8 border border-outline bg-white shadow-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant block mb-4">
              CURATORIAL // CHRONOLOGY &amp; ROLES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SURWEESH_ARTIST_PROFILE.exhibitions.map((ex, i) => (
                <div key={i} className="p-4 bg-surface border border-outline">
                  <span className="font-headline text-xl text-secondary block font-normal">
                    {ex.year}
                  </span>
                  <strong className="font-body text-sm text-on-surface block mt-1">
                    {ex.title}
                  </strong>
                  <span className="font-mono text-xs text-on-surface-variant block mt-1">
                    {ex.venue}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Hairline Divider */}
      <div className="border-t border-outline mb-16 md:mb-24"></div>

      {/* ── 04. Direct Collaboration CTA ── */}
      <section className="text-center py-12 max-w-2xl mx-auto">
        <h3 className="font-headline text-3xl sm:text-4xl font-normal text-on-surface mb-4">
          Engage with A FOR ART
        </h3>
        <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-8">
          Explore the practicing artists in our Gallery, or reach out for curatorial inquiries and architectural commissions.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/gallery"
            className="w-full sm:w-auto px-8 py-3.5 bg-primary text-surface font-body text-sm font-medium hover:bg-secondary transition-colors inline-flex items-center justify-center space-x-2"
          >
            <span>Explore the Gallery</span>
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
