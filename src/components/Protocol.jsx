import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Zap, ShieldCheck, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for stacked cards with pin: true
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      // Step 1: Card 2 slides over Card 1. Card 1 scales to 0.92, shifts slightly and fades smoothly
      tl.to('.card-1-inner', {
        scale: 0.92,
        y: -15,
        opacity: 0.4,
        ease: 'power2.inOut',
        duration: 1,
      }, 'step1')
      .fromTo('.card-2', {
        yPercent: 100,
        opacity: 0.9,
      }, {
        yPercent: 0,
        opacity: 1,
        ease: 'power2.inOut',
        duration: 1,
      }, 'step1');

      // Step 2: Card 3 slides over Card 2. Card 2 scales to 0.92, shifts slightly and fades smoothly
      tl.to('.card-2-inner', {
        scale: 0.92,
        y: -15,
        opacity: 0.4,
        ease: 'power2.inOut',
        duration: 1,
      }, 'step2')
      .fromTo('.card-3', {
        yPercent: 100,
        opacity: 0.9,
      }, {
        yPercent: 0,
        opacity: 1,
        ease: 'power2.inOut',
        duration: 1,
      }, 'step2');

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="protocole"
      ref={containerRef}
      className="relative w-full h-screen bg-cream overflow-hidden flex flex-col items-center justify-center px-4 sm:px-8"
    >
      {/* Background Micro Title */}
      <div className="absolute top-8 left-8 sm:left-14 z-10 flex items-center gap-2 font-mono text-xs text-charcoal/60 uppercase tracking-widest">
        <span className="w-2 h-2 rounded-full bg-clay" />
        <span>Protocole d'Expédition Côtier // Archive Empilée</span>
      </div>

      {/* Cards Stack Container */}
      <div className="relative w-full max-w-5xl h-[78vh] sm:h-[75vh] max-h-[640px]">
        
        {/* =========================================================
            CARTE 1 : ENLÈVEMENT ÉCLAIR & GÉOMÉTRIE ROTATIVE
           ========================================================= */}
        <div className="card-1 absolute inset-0 w-full h-full">
          <div className="card-1-inner w-full h-full rounded-[3rem] bg-moss-600 text-cream p-8 sm:p-12 md:p-14 border border-moss-500 shadow-2xl flex flex-col justify-between overflow-hidden relative transition-transform">
            
            {/* Unique Canvas/SVG Animation 1 : Rotating Sonar Geometric Circles */}
            <div className="absolute -right-16 -bottom-16 sm:-right-8 sm:-bottom-8 w-72 sm:w-96 h-72 sm:h-96 pointer-events-none opacity-30 sm:opacity-40">
              <svg viewBox="0 0 400 400" className="w-full h-full animate-[spin_24s_linear_infinite]">
                <circle cx="200" cy="200" r="180" fill="none" stroke="#FAF1ED" strokeWidth="1" strokeDasharray="4 8" />
                <circle cx="200" cy="200" r="140" fill="none" stroke="#FAF1ED" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="90" fill="none" stroke="#FAF1ED" strokeWidth="1" strokeDasharray="6 6" />
                <circle cx="200" cy="200" r="40" fill="none" stroke="#CC5833" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#FAF1ED" strokeWidth="1" strokeDasharray="2 4" />
                <line x1="20" y1="200" x2="380" y2="200" stroke="#FAF1ED" strokeWidth="1" strokeDasharray="2 4" />
                <circle cx="200" cy="200" r="6" fill="#CC5833" />
              </svg>
            </div>

            {/* Top Info */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-clay uppercase px-3.5 py-1 rounded-full bg-cream/10 border border-white/10">
                // PROTOCOLE 01
              </span>
              <span className="font-mono text-xs text-cream/70">
                LATENCE : &lt; 15 MIN
              </span>
            </div>

            {/* Core Content */}
            <div className="relative z-10 max-w-xl">
              <h3 className="font-sans font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight text-cream mb-4 leading-tight">
                01. Réquisition Éclair & Télémétrie Initialisée
              </h3>
              <p className="font-sans text-sm sm:text-lg text-cream/80 leading-relaxed font-normal">
                Déclenchement instantané de la flotte motorisée dès validation. Prise en charge sur site en moins de 15 minutes avec génération d'un jeton télémétrique unique et scellé inviolable.
              </p>
            </div>

            {/* Bottom Status Ticker */}
            <div className="relative z-10 pt-6 border-t border-cream/15 flex items-center justify-between font-mono text-xs text-cream/70">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                Affectation dynamique Kribi
              </span>
              <span>Étape 1 sur 3</span>
            </div>

          </div>
        </div>

        {/* =========================================================
            CARTE 2 : ROUTAGE DYNAMIQUE & BALAYAGE LASER
           ========================================================= */}
        <div className="card-2 absolute inset-0 w-full h-full">
          <div className="card-2-inner w-full h-full rounded-[3rem] bg-charcoal text-cream p-8 sm:p-12 md:p-14 border border-charcoal-border shadow-2xl flex flex-col justify-between overflow-hidden relative transition-transform">
            
            {/* Unique Canvas/SVG Animation 2 : Horizontal Laser Sweep Line on Dot Grid */}
            <div className="absolute right-4 bottom-4 sm:right-10 sm:bottom-10 w-72 sm:w-96 h-64 sm:h-80 pointer-events-none opacity-40">
              {/* Dot Grid */}
              <div className="relative w-full h-full">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1.5" fill="#FAF1ED" opacity="0.35" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#dotGrid)" />
                </svg>

                {/* Sweeping Laser Line */}
                <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-clay to-transparent shadow-[0_0_12px_#CC5833] animate-[bounce_4s_infinite_ease-in-out]" />
              </div>
            </div>

            {/* Top Info */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-clay uppercase px-3.5 py-1 rounded-full bg-cream/10 border border-white/10">
                // PROTOCOLE 02
              </span>
              <span className="font-mono text-xs text-cream/70">
                VÉLOCITÉ : 45 KM/H
              </span>
            </div>

            {/* Core Content */}
            <div className="relative z-10 max-w-xl">
              <h3 className="font-sans font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight text-cream mb-4 leading-tight">
                02. Transit Vectoriel Côtier & Suivi Satellitaire
              </h3>
              <p className="font-sans text-sm sm:text-lg text-cream/80 leading-relaxed font-normal">
                Navigation prédictive évitant les congestions entre le port en eaux profondes et le centre-ville. Flux télémétrique diffusé à 44.1 Hz pour une visibilité totale de la position.
              </p>
            </div>

            {/* Bottom Status Ticker */}
            <div className="relative z-10 pt-6 border-t border-cream/15 flex items-center justify-between font-mono text-xs text-cream/70">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-clay animate-pulse" />
                Vecteur en approche continue
              </span>
              <span>Étape 2 sur 3</span>
            </div>

          </div>
        </div>

        {/* =========================================================
            CARTE 3 : REMISE CERTIFIÉE & FORME D'ONDE PULSANTE ECG
           ========================================================= */}
        <div className="card-3 absolute inset-0 w-full h-full">
          <div className="card-3-inner w-full h-full rounded-[3rem] bg-cream-50 text-charcoal p-8 sm:p-12 md:p-14 border border-moss/20 shadow-2xl flex flex-col justify-between overflow-hidden relative transition-transform">
            
            {/* Unique Canvas/SVG Animation 3 : Pulsing ECG Waveform with stroke-dashoffset */}
            <div className="absolute right-4 bottom-8 sm:right-8 sm:bottom-12 w-80 sm:w-[28rem] h-48 pointer-events-none opacity-40">
              <svg viewBox="0 0 500 150" className="w-full h-full">
                <path
                  d="M0,75 L80,75 L110,35 L140,115 L170,15 L200,125 L230,75 L320,75 L345,45 L370,105 L395,75 L500,75"
                  fill="none"
                  stroke="#CC5833"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-[dash_3.5s_linear_infinite]"
                  style={{
                    strokeDasharray: '600',
                    strokeDashoffset: '600',
                  }}
                />
              </svg>
              <style>{`
                @keyframes dash {
                  to {
                    strokeDashoffset: 0;
                  }
                }
              `}</style>
            </div>

            {/* Top Info */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-clay uppercase px-3.5 py-1 rounded-full bg-clay/10 border border-clay/20">
                // PROTOCOLE 03
              </span>
              <span className="font-mono text-xs text-moss font-bold">
                TOTAL : &lt; 120 MINUTES
              </span>
            </div>

            {/* Core Content */}
            <div className="relative z-10 max-w-xl">
              <h3 className="font-sans font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight text-charcoal mb-4 leading-tight">
                03. Réception Certifiée & Décharge Cryptographique
              </h3>
              <p className="font-sans text-sm sm:text-lg text-charcoal/80 leading-relaxed font-normal">
                Remise en main propre sous horodatage sécurisé. Validation par scan QR ou signature électronique avec génération automatique de la facture et de la preuve de livraison horodatée.
              </p>
            </div>

            {/* Bottom Status Ticker */}
            <div className="relative z-10 pt-6 border-t border-moss/10 flex items-center justify-between font-mono text-xs text-charcoal/70">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-600" />
                Cycle complété avec succès
              </span>
              <span className="text-clay font-bold">Étape 3 sur 3</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

