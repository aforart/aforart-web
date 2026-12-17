"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, User } from "lucide-react";

export default function NavShell() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const isGateway = pathname === "/";

  const standardNavLinks = [
    { label: "Home", href: "/home" },
    { label: "Collection", href: "/artworks" },
    { label: "Custom Murals & Commissions", href: "/commissions/new" },
    { label: "Philosophy & About", href: "/about" },
  ];

  const gatewayNavLinks = [
    { label: "COLLECTION", href: "/artworks" },
    { label: "COMMISSIONS", href: "/commissions/new" },
    { label: "PHILOSOPHY & ABOUT", href: "/about" },
  ];

  useEffect(() => {
    const updateCount = () => {
      try {
        const stored = localStorage.getItem("afa_cart_count");
        if (stored) setCartCount(parseInt(stored, 10));
      } catch { }
    };
    updateCount();
    window.addEventListener("storage", updateCount);
    return () => window.removeEventListener("storage", updateCount);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline">
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-5 max-w-7xl mx-auto">
        {/* Left: Brand Logo / Wordmark */}
        <div className="flex items-center">
          <Link
            href="/"
            className="font-headline text-xl md:text-2xl font-medium tracking-tight text-on-surface hover:opacity-85 transition-opacity"
          >
            A FOR ART
          </Link>
        </div>



        {/* Right (Gateway) or Centre/Right (Main Website): Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {isGateway ? (
            <div className="flex items-center space-x-4 lg:space-x-6 text-[11px] font-mono uppercase tracking-widest text-on-surface-variant">
              {gatewayNavLinks.map((link, idx) => (
                <div key={link.href} className="flex items-center space-x-4 lg:space-x-6">
                  <Link
                    href={link.href}
                    className="hover:text-on-surface transition-colors"
                  >
                    {link.label}
                  </Link>
                  {idx < gatewayNavLinks.length - 1 && (
                    <span className="text-outline font-light select-none">|</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            standardNavLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href === "/artworks" && pathname.startsWith("/artworks")) ||
                (link.href === "/home" && (pathname === "/home" || pathname === "/editorial"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-mono tracking-wider transition-all duration-200 pb-1 ${active
                      ? "text-on-surface border-b border-on-surface font-medium"
                      : "text-on-surface-variant hover:text-on-surface"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })
          )}
        </nav>

        {/* Trailing Actions (Non-gateway only) */}
        {!isGateway && (
          <div className="hidden md:flex items-center space-x-5">
            <Link
              href="/contact"
              className="text-xs font-mono uppercase tracking-wider text-on-surface hover:text-secondary transition-colors pb-0.5 border-b border-transparent hover:border-on-surface"
            >
              Enquire
            </Link>

            <Link
              href="/cart"
              className="relative text-on-surface-variant hover:text-on-surface transition-colors flex items-center"
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-primary text-surface text-[10px] font-mono grid place-items-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="text-on-surface-variant hover:text-on-surface transition-colors flex items-center"
              aria-label="Account Profile"
            >
              <User size={18} />
            </Link>
          </div>
        )}

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-on-surface p-1"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-outline px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3 font-mono text-xs uppercase tracking-wider">
            {(isGateway ? gatewayNavLinks : standardNavLinks).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-on-surface-variant hover:text-on-surface py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {!isGateway && (
            <div className="pt-4 border-t border-outline flex items-center justify-between text-xs font-mono">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="text-on-surface font-medium hover:text-secondary"
              >
                Enquire
              </Link>
              <div className="flex items-center space-x-4">
                <Link
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-1 text-on-surface-variant"
                >
                  <ShoppingBag size={16} />
                  <span>Cart ({cartCount})</span>
                </Link>
                <Link
                  href="/account"
                  onClick={() => setIsOpen(false)}
                  className="text-on-surface-variant"
                >
                  <User size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
