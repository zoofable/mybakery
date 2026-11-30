"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import BakeryIcon from "./BakeryIcon";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return (
    <footer className="relative mt-20">
      {/* Melting cream wave */}
      <div className="relative -mb-1">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-16 sm:h-24">
          <path
            d="M0,60 C120,100 240,20 360,60 C480,100 600,20 720,60 C840,100 960,20 1080,60 C1200,100 1320,20 1440,60 L1440,120 L0,120 Z"
            fill="#FFB6C9"
          />
          <path
            d="M0,80 C160,110 320,50 480,80 C640,110 800,50 960,80 C1120,110 1280,50 1440,80 L1440,120 L0,120 Z"
            fill="#FFE4EC"
          />
        </svg>
      </div>

      <div className="bg-pink pt-8 pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BakeryIcon size={32} variant="cupcake" />
                <span className="font-display text-lg font-bold text-brown-dark">honeybun</span>
              </div>
              <p className="text-sm text-text-light leading-relaxed">
                Handcrafted treats made with love. Every bite is a little piece of happiness.
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-brown-dark mb-3 uppercase tracking-wide">Shop</h4>
              <div className="space-y-2">
                {["Cakes", "Cupcakes", "Cookies", "Ice Cream", "Pastries"].map((c) => (
                  <Link key={c} href={`/shop?category=${c.toLowerCase().replace(" ", "-")}`} className="block text-sm text-text-light hover:text-brown-dark transition-colors">
                    {c}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-brown-dark mb-3 uppercase tracking-wide">Company</h4>
              <div className="space-y-2">
                {[
                  { href: "/about", label: "About Us" },
                  { href: "/custom-orders", label: "Custom Orders" },
                  { href: "/contact", label: "Contact" },
                  { href: "/faq", label: "FAQ" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="block text-sm text-text-light hover:text-brown-dark transition-colors">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-brown-dark mb-3 uppercase tracking-wide">Newsletter</h4>
              <p className="text-sm text-text-light mb-3">Get sweet updates & exclusive offers!</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 rounded-full bg-white/70 border border-pink-dark/30 text-sm text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-pink-dark/50"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-pink-dark text-white text-sm font-semibold hover:bg-peach-dark transition-colors"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-pink-dark/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-light">&copy; {year ?? ""} honeybun. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <BakeryIcon size={20} variant="heart" className="opacity-40" />
              <span className="text-xs text-text-light">Made with love & sprinkles</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
