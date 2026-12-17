"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingBag, Check, ArrowRight } from "lucide-react";
import { Artwork } from "../types";
import { api } from "../lib/api";

interface ProductCardProps {
  artwork: Artwork;
}

export default function ProductCard({ artwork }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const formatPrice = (price: number, currency: string) => {
    if (currency === "INR") {
      return `₹${price.toLocaleString("en-IN")}`;
    }
    return `$${price.toLocaleString("en-US")}`;
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      setIsAdding(true);
      const updatedCart = await api.addToCart(artwork.id, "none", 1);
      const totalCount = updatedCart.items.reduce((sum, item) => sum + item.quantity, 0);
      localStorage.setItem("afa_cart_count", totalCount.toString());
      window.dispatchEvent(new Event("storage"));
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <article className="group flex flex-col bg-white border border-outline transition-all duration-300 hover:shadow-md">
      {/* Visual Well */}
      <Link
        href={`/artworks/${artwork.slug || artwork.id}`}
        className="block relative aspect-[4/5] bg-surface-container overflow-hidden p-6 border-b border-outline"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artwork.primary_image_url}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 bg-surface/95 border border-outline font-mono text-[10px] uppercase tracking-wider text-on-surface">
          {artwork.category}
        </div>
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-surface/95 border border-outline font-mono text-[10px] text-secondary">
          {artwork.edition}
        </div>
      </Link>

      {/* Meta Information */}
      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
        <div>
          <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider block mb-1.5">
            {artwork.artist_name || "Prabakaran Swaminathan"}
          </span>
          <h3 className="font-headline text-xl text-on-surface group-hover:text-secondary transition-colors line-clamp-1 font-normal">
            <Link href={`/artworks/${artwork.slug || artwork.id}`}>{artwork.title}</Link>
          </h3>
          <p className="font-mono text-xs text-on-surface-variant line-clamp-1 mt-1">
            {artwork.medium} · {artwork.dimensions}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-outline">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant block">Acquisition</span>
            <span className="font-headline text-sm font-medium text-secondary">
              Available on Request
            </span>
          </div>

          <Link
            href={`/artworks/${artwork.slug || artwork.id}`}
            className="px-3.5 h-9 inline-flex items-center gap-1.5 bg-primary hover:bg-secondary text-surface text-xs font-mono tracking-wider transition-all"
          >
            <span>View Dossier</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
}
