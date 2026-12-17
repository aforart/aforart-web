import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Collection } from "../types";

interface CollectionCardProps {
  collection: Collection;
  index: number;
}

export default function CollectionCard({ collection, index }: CollectionCardProps) {
  const isPrimary = index < 2;

  return (
    <article
      className={`group relative min-h-[460px] md:min-h-[520px] rounded-lg border border-border overflow-hidden bg-panel flex flex-col justify-end p-8 transition-all duration-500 hover:border-cyan/50 hover:shadow-cyan ${
        isPrimary ? "col-span-6 lg:col-span-3" : "col-span-6 lg:col-span-2"
      }`}
    >
      {/* Background Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={collection.cover_image_url}
        alt={collection.title}
        className="absolute inset-0 w-full h-full object-cover filter saturate-[0.85] contrast-[1.1] transition-transform duration-700 group-hover:scale-105 group-hover:saturate-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

      {/* Index Badge */}
      <div className="absolute top-6 right-6 font-display font-black text-2xl text-white/40 group-hover:text-cyan-bright transition-colors">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Content */}
      <div className="relative z-10">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-bright mb-2 block">
          Curated Drop
        </span>
        <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-2 group-hover:text-cyan-bright transition-colors">
          <Link href={`/collections/${collection.slug}`}>{collection.title}</Link>
        </h3>
        <p className="font-body text-sm text-text-muted mb-5 line-clamp-2">{collection.tagline}</p>

        <Link
          href={`/collections/${collection.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider uppercase text-white hover:text-cyan-bright transition-colors"
        >
          Explore Collection <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}

