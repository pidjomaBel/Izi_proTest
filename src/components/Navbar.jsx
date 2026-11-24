import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Package, ShieldCheck } from 'lucide-react';

export default function Navbar({ onOpenRegistration }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-2.5 rounded-full border shadow-xl ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-md border-moss/20 text-charcoal shadow-moss/10'
            : 'bg-charcoal/80 backdrop-blur-md border-white/20 text-cream shadow-black/40'
        }`}
      >
        {/* Brand Logo with delivery parcel indicator */}
        <a href="#" className="flex items-center gap-2 group interactive-lift">
          <div className="w-7 h-7 rounded-lg bg-clay flex items-center justify-center text-white shadow-sm">
            <Package className="w-4 h-4" />
          </div>
          <span className="font-sans font-extrabold tracking-tight text-base sm:text-lg">
            LivrExpress<span className="text-clay font-mono text-xs ml-0.5">.2h</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium tracking-tight">
          <a
            href="#fonctionnalites"
            className={`interactive-lift transition-colors ${
              scrolled ? 'text-charcoal/80 hover:text-clay' : 'text-cream/85 hover:text-white'
            }`}
          >
            Services & Colis
          </a>
          <a
            href="#philosophie"
            className={`interactive-lift transition-colors ${
              scrolled ? 'text-charcoal/80 hover:text-clay' : 'text-cream/85 hover:text-white'
            }`}
          >
            Notre Engagement
          </a>
          <a
            href="#protocole"
            className={`interactive-lift transition-colors ${
              scrolled ? 'text-charcoal/80 hover:text-clay' : 'text-cream/85 hover:text-white'
            }`}
          >
            Circuit Kribi
          </a>
          <a
            href="#tarification"
            className={`interactive-lift transition-colors ${
              scrolled ? 'text-charcoal/80 hover:text-clay' : 'text-cream/85 hover:text-white'
            }`}
          >
            Tarifs
          </a>
        </div>

        {/* CTA Button with magnetic feeling & direct registration modal trigger */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenRegistration}
            className="btn-magnetic px-4 sm:px-5 py-2 rounded-full bg-clay text-white text-xs sm:text-sm font-semibold tracking-wide shadow-md shadow-clay/20 cursor-pointer"
          >
            <span className="btn-slide bg-moss" />
            <span className="btn-content flex items-center gap-1.5">
              <span>Commencer l'essai</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
