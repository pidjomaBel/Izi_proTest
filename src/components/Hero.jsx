import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Activity, MapPin, Shield, Package, Clock, Bike, CheckCircle2 } from 'lucide-react';

export default function Hero({ onOpenRegistration }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-badge', {
        y: 25,
        opacity: 0,
        duration: 0.7,
        delay: 0.15,
      })
      .from('.hero-title-lead', {
        y: 35,
        opacity: 0,
        duration: 0.8,
      }, '-=0.4')
      .from('.hero-title-italic', {
        y: 40,
        opacity: 0,
        duration: 0.9,
      }, '-=0.5')
      .from('.hero-desc', {
        y: 25,
        opacity: 0,
        duration: 0.7,
      }, '-=0.5')
      .from('.hero-cta-group', {
        y: 25,
        opacity: 0,
        duration: 0.7,
      }, '-=0.4')
      .from('.hero-proof', {
        y: 15,
        opacity: 0,
        duration: 0.6,
      }, '-=0.5')
      .from('.hero-card-preview', {
        y: 40,
        opacity: 0,
        duration: 0.9,
      }, '-=0.6')
      .from('.hero-telemetry', {
        y: 20,
        opacity: 0,
        duration: 0.7,
      }, '-=0.4');

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[100dvh] pt-28 sm:pt-36 md:pt-40 pb-16 sm:pb-24 overflow-hidden flex flex-col justify-between"
    >
      {/* Background Visual: Coastal City Port & Maritime Transportation Banner of Kribi */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=2600&q=85"
          alt="Bannière Port et Ville Côtière de Kribi"
          className="w-full h-full object-cover object-center scale-100 will-change-transform"
        />
        {/* Layered Gradient to keep text 100% legible while showing coastal city port activity */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/70 to-charcoal/30" />
      </div>

      {/* Main Hero Container - with clear top clearance from the floating menu */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-7">
            {/* Monospace Badge identifying business activity & coastal city */}
            <div className="hero-badge inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cream/15 border border-cream/25 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-clay animate-ping" />
              <Package className="w-3.5 h-3.5 text-clay" />
              <span className="font-mono text-xs tracking-wider text-cream uppercase font-semibold">
                Livraison Express &middot; Kribi &amp; Port en eaux profondes
              </span>
            </div>

            {/* Hero Title with fixed preset pattern */}
            <h1 className="tracking-tight text-cream mb-6">
              <span className="hero-title-lead block font-sans font-extrabold text-3xl sm:text-5xl md:text-6xl leading-[1.05]">
                Vos colis à Kribi,
              </span>
              <span className="hero-title-italic block font-dramatic italic font-normal text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] text-clay mt-1 sm:mt-2">
                en moins de 2h.
              </span>
            </h1>

            {/* Subtitle: concrete promise + social proof, two scannable sentences */}
            <p className="hero-desc font-sans text-base sm:text-lg md:text-xl text-cream/85 max-w-2xl font-normal leading-relaxed mb-8">
              Du quai du Port au centre-ville, une flotte dédiée à <strong>Kribi</strong> livre vos plis urgents, colis e-commerce et pièces industrielles en <strong>moins de 2 heures</strong>. Suivi GPS en direct et preuve de remise par QR code inclus — vous savez toujours où est votre colis.
            </p>

            {/* CTAs with registration modal action */}
            <div className="hero-cta-group flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenRegistration}
                className="btn-magnetic px-7 py-4 rounded-full bg-clay text-white font-semibold text-sm sm:text-base tracking-wide shadow-xl shadow-clay/30 cursor-pointer"
              >
                <span className="btn-slide bg-moss" />
                <span className="btn-content flex items-center gap-2">
                  <span>Envoyer mon premier colis</span>
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </button>

              <a
                href="#fonctionnalites"
                className="btn-magnetic px-6 py-4 rounded-full bg-cream/10 hover:bg-cream/20 border border-cream/20 backdrop-blur-md text-cream font-medium text-sm sm:text-base tracking-wide"
              >
                <span className="btn-slide bg-white/20" />
                <span className="btn-content flex items-center gap-2">
                  <Activity className="w-4 h-4 text-clay" />
                  <span>Voir la flotte en action</span>
                </span>
              </a>
            </div>

            {/* Trust strip: social proof at the exact decision point, right under the CTAs */}
            <div className="hero-proof mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] text-cream/70">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <span className="w-6 h-6 rounded-full bg-clay border-2 border-charcoal flex items-center justify-center text-[9px] font-bold text-white">CM</span>
                  <span className="w-6 h-6 rounded-full bg-moss border-2 border-charcoal flex items-center justify-center text-[9px] font-bold text-white">SN</span>
                  <span className="w-6 h-6 rounded-full bg-cream border-2 border-charcoal flex items-center justify-center text-[9px] font-bold text-charcoal">AT</span>
                </div>
                <span><strong className="text-cream font-semibold">+340</strong> livraisons cette semaine à Kribi</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <span>SLA 120 min respecté à <strong className="text-cream font-semibold">98 %</strong></span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Delivery Activity Card (Visual proof of delivery activity in Kribi) */}
          <div className="hero-card-preview lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-md rounded-[2.5rem] p-6 sm:p-7 border border-white/20 shadow-2xl text-charcoal space-y-5">
              
              {/* Card Header with real-time status */}
              <div className="flex items-center justify-between pb-4 border-b border-charcoal/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-clay/10 text-clay flex items-center justify-center">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal">
                      Course En Transit Direct
                    </div>
                    <div className="text-[11px] text-charcoal/60">
                      ID : #LX-8492 &middot; Priorité Express
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 text-green-700 font-mono text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  &lt; 2h Garanti
                </span>
              </div>

              {/* Transit Route details in Kribi */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-moss/10 text-moss flex items-center justify-center shrink-0 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-moss" />
                  </div>
                  <div>
                    <span className="text-charcoal/50 text-[10px] uppercase block">DÉPART (14h12)</span>
                    <strong className="text-charcoal font-sans text-sm">Port Autonome de Kribi (Zone Mboro)</strong>
                  </div>
                </div>

                <div className="ml-2.5 border-l-2 border-dashed border-clay/40 h-5" />

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-clay/15 text-clay flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-charcoal/50 text-[10px] uppercase block">DESTINATION ESTIMÉE (14h48)</span>
                    <strong className="text-charcoal font-sans text-sm">Centre-Ville &middot; Rue des Banques</strong>
                  </div>
                </div>
              </div>

              {/* Progress & Live Telemetry Metrics */}
              <div className="p-4 rounded-2xl bg-cream-100 border border-moss/10 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-charcoal/70 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-clay" />
                    Temps restant
                  </span>
                  <span className="font-bold text-clay text-sm">36 min</span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-charcoal/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-clay h-full w-[65%] rounded-full transition-all duration-500" />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-charcoal/60 pt-1">
                  <span>Vitesse : 48 km/h</span>
                  <span>Coursier : Samuel N.</span>
                </div>
              </div>

              {/* Action in Card */}
              <button
                onClick={onOpenRegistration}
                className="w-full py-3 rounded-full bg-charcoal text-cream hover:bg-moss text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Package className="w-3.5 h-3.5 text-clay" />
                <span>Réserver mon enlèvement</span>
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Live Telemetry Corridor Ticker */}
      <div className="hero-telemetry relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mt-8 sm:mt-10">
        <div className="pt-6 border-t border-cream/15 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 font-mono text-xs text-cream/75">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-clay shrink-0" />
            <div>
              <div className="text-cream font-semibold font-sans text-xs sm:text-sm">Réseau Côtier Actif</div>
              <div className="text-[11px]">Port &middot; Ville &middot; Lobé &middot; Batanga</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-clay shrink-0" />
            <div>
              <div className="text-cream font-semibold font-sans text-xs sm:text-sm">Délai Moyen Constaté</div>
              <div className="text-[11px]">42 min (SLA &lt; 120 min)</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bike className="w-4 h-4 text-clay shrink-0" />
            <div>
              <div className="text-cream font-semibold font-sans text-xs sm:text-sm">Flotte Mobilisée</div>
              <div className="text-[11px]">Motos &amp; Tricycles sécurisés</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-clay shrink-0" />
            <div>
              <div className="text-cream font-semibold font-sans text-xs sm:text-sm">Preuve Numérique</div>
              <div className="text-[11px]">Photo &amp; Signature QR en direct</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
