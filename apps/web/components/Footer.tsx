"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Mail } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const isGateway = pathname === "/";

  if (isGateway) {
    return (
      <footer className="w-full px-6 lg:px-14 py-8 bg-surface-container-low border-t border-outline mt-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 max-w-7xl mx-auto">
          {/* Philosophical Inscription */}
          <div className="space-y-1">
            <p className="font-headline text-lg sm:text-xl tracking-tight text-on-surface italic">
              &ldquo;Make space for art. Make art part of your space.&rdquo;
            </p>
            <p className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
              Curatorial Direction: Prabakaran Swaminathan, Sutharth SPrabakaran, Suweesh SPrabakaran.
            </p>
          </div>

          {/* Legal & Index Colophon Links */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 font-mono text-[11px] text-on-surface-variant">
            <span>© 2026 A FOR ART. All rights reserved.</span>
            <div className="flex items-center space-x-3">
              <Link href="/about" className="hover:text-on-surface transition-colors">
                Curatorial Mission
              </Link>
              <span className="text-outline">/</span>
              <Link href="/about" className="hover:text-on-surface transition-colors">
                Terms of Provenance
              </Link>
              <span className="text-outline">/</span>
              <Link href="/artworks" className="hover:text-on-surface transition-colors">
                Dimension Index
              </Link>
              <span className="text-outline">/</span>
              <a
                href="https://www.instagram.com/aforart.official?avpt=dzQycThlYWM2bHJx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-surface transition-colors"
              >
                <Instagram size={12} />
                <span>Instagram</span>
              </a>
              <span className="text-outline">/</span>
              <a
                href="mailto:aforart.official@gmail.com"
                className="inline-flex items-center gap-1 hover:text-on-surface transition-colors"
              >
                <Mail size={12} />
                <span>aforart.official@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-surface-container-low border-t border-outline mt-auto">
      <div className="w-full px-6 md:px-12 py-16 max-w-7xl mx-auto flex flex-col space-y-12">
        {/* Top Row: Brand & Editorial Statement */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-6 pb-8 border-b border-outline">
          <div>
            <span className="font-headline text-2xl md:text-3xl font-normal text-on-surface">
              A FOR ART
            </span>
            <p className="font-body text-sm text-on-surface-variant mt-2 max-w-md leading-relaxed">
              Make space for art. A curatorial sanctuary founded on quiet contemplation, architectural dialogue, and raw materiality.
            </p>
          </div>

          {/* Directorate Attribution */}
          <div className="font-mono text-xs text-on-surface-variant md:text-right space-y-1">
            <p className="text-on-surface font-medium uppercase tracking-wider">Curatorial Team</p>
            <p>Prabakaran Swaminathan</p>
            <p>Sutharth SPrabakaran</p>
            <p>Suweesh SPrabakaran</p>
          </div>
        </div>

        {/* Directory Links */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs">
          <Link href="/artworks" className="text-on-surface font-medium hover:text-secondary transition-colors">
            Explore Art
          </Link>
          <Link href="/commissions/new" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Custom Murals &amp; Commissions
          </Link>
          <Link href="/about" className="text-on-surface-variant hover:text-on-surface transition-colors">
            About
          </Link>
          <Link href="/artworks" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Archive
          </Link>
          <Link href="/contact" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Enquiries
          </Link>
          <Link href="/about" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Colophon
          </Link>
          <a
            href="https://www.instagram.com/aforart.official?avpt=dzQycThlYWM2bHJx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <Instagram size={13} />
            <span>Instagram</span>
          </a>
          <a
            href="mailto:aforart.official@gmail.com"
            className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <Mail size={13} />
            <span>aforart.official@gmail.com</span>
          </a>
        </div>

        {/* Bottom Line: Exact Immutable Copyright & Location coordinates */}
        <div className="border-t border-outline pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-mono text-on-surface-variant">
          <p className="leading-relaxed">
            © 2026 A FOR ART. Make space for art. Prabakaran Swaminathan, Sutharth SPrabakaran, Suweesh SPrabakaran.
          </p>
          <div className="flex items-center space-x-4">
            <span>Chennai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
