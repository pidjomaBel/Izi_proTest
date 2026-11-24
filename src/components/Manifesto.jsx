import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Compass, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal badge & statement 1
      gsap.from('.manifesto-lead', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // Split words animation for statement 2
      gsap.from('.manifesto-word', {
        scrollTrigger: {
          trigger: '.manifesto-statement-2',
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Split sentence into words for dramatic reveal
  const statementWords = [
    { text: 'Nous', isAccent: false },
    { text: 'nous', isAccent: false },
    { text: 'concentrons', isAccent: false },
    { text: 'sur', isAccent: false },
    { text: ':', isAccent: false },
    { text: 'la', isAccent: false },
    { text: 'pulsation', isAccent: false },
    { text: 'vivante', isAccent: false },
    { text: 'de', isAccent: false },
    { text: 'Kribi,', isAccent: false },
    { text: 'un', isAccent: false },
    { text: 'rayon', isAccent: false },
    { text: 'de', isAccent: false },
    { text: '120', isAccent: true },
    { text: 'minutes', isAccent: true },
    { text: 'garanti', isAccent: true },
    { text: 'et', isAccent: false },
    { text: 'une', isAccent: false },
    { text: 'rigueur', isAccent: false },
    { text: 'télémétrique', isAccent: true },
    { text: 'absolue.', isAccent: true },
  ];

  return (
    <section
      id="philosophie"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 md:py-44 bg-charcoal text-cream overflow-hidden"
    >
      {/* Background Coastal Port Logistics Texture */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src="https://images.unsplash.com/photo-1519074069444-1ba4ea16e6f4?auto=format&fit=crop&w=2600&q=85"
          alt="Port maritime et littoral de Kribi"
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/90 to-charcoal" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-12 lg:px-20">
        {/* Monospace section indicator */}
        <div className="manifesto-lead inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream/10 border border-white/10 text-cream/80 font-mono text-xs uppercase tracking-widest mb-12 sm:mb-16">
          <Compass className="w-3.5 h-3.5 text-clay" />
          <span>Le Manifeste // Précision Côtière</span>
        </div>

        {/* Contrasting Statement 1: Industry common approach (neutral, smaller) */}
        <div className="manifesto-lead mb-10 sm:mb-14 max-w-3xl">
          <p className="font-sans text-lg sm:text-xl md:text-2xl text-cream/50 leading-relaxed font-normal">
            « La plupart des services de messagerie se concentrent sur :{' '}
            <span className="text-cream/70">
              des tournées groupées différées, des promesses vagues à 24-48 heures et l'opacité sur l'avancement du colis.
            </span>{' '}
            »
          </p>
        </div>

        {/* Subtle separator */}
        <div className="manifesto-lead w-24 h-px bg-gradient-to-r from-clay to-transparent mb-12 sm:mb-16" />

        {/* Contrasting Statement 2: Differentiated approach (massive, dramatic serif italic, accent colored) */}
        <div className="manifesto-statement-2 max-w-5xl">
          <h2 className="font-dramatic italic font-normal text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-cream tracking-tight">
            {statementWords.map((word, i) => (
              <span
                key={i}
                className={`manifesto-word inline-block mr-2.5 sm:mr-4 ${
                  word.isAccent ? 'text-clay not-italic font-sans font-extrabold' : ''
                }`}
              >
                {word.text}
              </span>
            ))}
          </h2>
        </div>

        {/* Bottom Proof Metric Footnote */}
        <div className="manifesto-lead mt-16 sm:mt-24 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 font-mono text-xs text-cream/60">
          <div>
            <div className="text-clay font-bold text-sm mb-1">01 / ENGAGEMENT FERME</div>
            <div>Chronométrage déclenché dès la commande. Prise en charge en 15 minutes.</div>
          </div>
          <div>
            <div className="text-clay font-bold text-sm mb-1">02 / GÉO-CLÔTURE KRIBI</div>
            <div>Couverture du Port en eaux profondes jusqu'au centre et la Lobé.</div>
          </div>
          <div>
            <div className="text-clay font-bold text-sm mb-1">03 / TRACABILITÉ SANS FAILLE</div>
            <div>Chaque transfert est validé par un token d'intégrité cryptographique.</div>
          </div>
        </div>

      </div>
    </section>
  );
}

