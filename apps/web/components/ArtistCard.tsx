import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Artist } from "../types";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-outline transition-all duration-300 hover:shadow-md">
      <Link
        href={`/artists/${artist.slug || artist.id}`}
        className="block relative aspect-[4/5] bg-surface-container overflow-hidden border-b border-outline"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artist.portrait_url || "/assets/entropy_portrait_1762595028.png"}
          alt={artist.name}
          className="w-full h-full object-cover grayscale contrast-110 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 bg-surface/95 border border-outline font-mono text-[10px] tracking-wider text-on-surface uppercase flex items-center gap-1">
          <BadgeCheck size={12} className="text-secondary" /> Cultural Author
        </div>
      </Link>

      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-secondary block mb-1">
            {artist.discipline}
          </span>
          <h3 className="font-headline text-2xl text-on-surface group-hover:text-secondary transition-colors font-normal">
            <Link href={`/artists/${artist.slug || artist.id}`}>{artist.name}</Link>
          </h3>
          <p className="font-body text-xs sm:text-sm text-on-surface-variant line-clamp-2 mt-2 leading-relaxed">
            {artist.bio}
          </p>
        </div>

        <div className="pt-4 border-t border-outline flex items-center justify-between font-mono text-xs text-on-surface-variant">
          <span>{artist.followers_count} Patrons</span>
          <Link
            href={`/artists/${artist.slug || artist.id}`}
            className="inline-flex items-center space-x-1 text-secondary hover:text-on-surface transition-colors"
          >
            <span>View Oeuvre</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
}
