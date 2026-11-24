import React, { useState } from 'react';
import { Check, ArrowUpRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export default function Pricing({ onOpenRegistration }) {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'perDelivery'

  const tiers = [
    {
      name: 'Essentiel',
      desc: 'Idéal pour les envois urgents ponctuels et les particuliers à Kribi.',
      price: '2 500',
      currency: 'FCFA',
      period: 'par course',
      isFeatured: false,
      ctaText: "Réserver une course",
      ctaHref: "#",
      features: [
        'Livraison garantie < 2 heures à Kribi',
        'Télémétrie GPS en direct par lien SMS',
        'Colis et plis jusqu\'à 5 kg',
        'Preuve de livraison photo & signature',
        'Support réactif 7j/7 (8h - 20h)',
      ],
    },
    {
      name: 'Performance',
      desc: 'La formule clé pour les commerces, restaurants et professionnels côtiers.',
      price: '45 000',
      currency: 'FCFA',
      period: 'par mois (25 courses)',
      isFeatured: true, // CARTE DU MILIEU QUI RESSORT
      badge: 'Le Choix Préféré des Pros',
      ctaText: "Commencer l'essai gratuit",
      ctaHref: "#",
      features: [
        '25 livraisons prioritaires incluses',
        'Délai de réquisition moyen : 8 minutes',
        'Colis jusqu\'à 15 kg par vecteur',
        'Portail télémétrique en direct multi-accès',
        'Facturation mensuelle centralisée',
        'Clé API & intégration boutique WhatsApp',
        'Assurance marchandise incluse',
      ],
    },
    {
      name: 'Entreprise',
      desc: 'Infrastructure sur-mesure pour les transitaires portuaires et groupes hôteliers.',
      price: '140 000',
      currency: 'FCFA',
      period: 'par mois',
      isFeatured: false,
      ctaText: 'Déployer la flotte dédiée',
      ctaHref: "#",
      features: [
        'Courses illimitées sur Kribi & environs',
        'Vecteur & coursier dédié exclusif',
        'Fret maritime & colis jusqu\'à 50 kg',
        'SLA contractuel garanti < 90 minutes',
        'Gestionnaire de compte dédié 24/7',
        'Audit télémétrique et rapports mensuels',
      ],
    },
  ];

  return (
    <section id="tarification" className="py-24 sm:py-32 bg-cream text-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-clay/10 text-clay font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Tarifs Transparents · Zéro Frais Cachés</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-5xl tracking-tight text-charcoal">
            Un instrument calibré pour chaque volume.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal/70 leading-relaxed">
            De la course urgente individuelle au flux continu du Port Autonome de Kribi. 
            Activez votre compte en 60 secondes.
          </p>
        </div>

        {/* 3-Tier Grid with Middle Card Popping Out */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {tiers.map((tier) => {
            const isMiddle = tier.isFeatured;

            return (
              <div
                key={tier.name}
                className={`relative rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                  isMiddle
                    ? 'bg-moss text-cream shadow-2xl ring-2 ring-clay/40 lg:-translate-y-4 lg:scale-105 z-20'
                    : 'bg-white/80 backdrop-blur-md text-charcoal border border-moss/10 shadow-lg shadow-moss/5 hover:border-moss/20 z-10'
                }`}
              >
                {/* Featured Badge */}
                {isMiddle && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-clay text-white font-mono text-xs font-bold uppercase tracking-wider shadow-md">
                    {tier.badge}
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`font-sans font-bold text-2xl tracking-tight ${isMiddle ? 'text-cream' : 'text-charcoal'}`}>
                      {tier.name}
                    </h3>
                    <span className="font-mono text-xs opacity-75 uppercase">
                      {isMiddle ? '// RECOMMANDÉ' : '// STANDARD'}
                    </span>
                  </div>

                  <p className={`text-sm mb-6 leading-relaxed ${isMiddle ? 'text-cream/80' : 'text-charcoal/70'}`}>
                    {tier.desc}
                  </p>

                  {/* Pricing Display */}
                  <div className="flex items-baseline gap-2 mb-8 pb-6 border-b border-current/10">
                    <span className={`font-sans font-black text-4xl sm:text-5xl tracking-tight ${isMiddle ? 'text-white' : 'text-charcoal'}`}>
                      {tier.price}
                    </span>
                    <span className="font-mono text-sm font-semibold">{tier.currency}</span>
                    <span className="text-xs font-mono opacity-70">/ {tier.period}</span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3.5 mb-10">
                    <div className="font-mono text-xs uppercase tracking-wider opacity-60 mb-2">
                      Inclus dans cette offre :
                    </div>
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isMiddle ? 'bg-clay text-white' : 'bg-moss/10 text-moss'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className={`leading-snug ${isMiddle ? 'text-cream/90' : 'text-charcoal/80'}`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Button */}
                <div>
                  <button
                    type="button"
                    onClick={onOpenRegistration}
                    className={`btn-magnetic w-full py-4 rounded-full font-sans font-semibold text-sm tracking-wide shadow-lg cursor-pointer ${
                      isMiddle
                        ? 'bg-clay text-white hover:bg-clay-600 shadow-clay/30'
                        : 'bg-charcoal text-cream hover:bg-moss'
                    }`}
                  >
                    <span className={`btn-slide ${isMiddle ? 'bg-charcoal' : 'bg-clay'}`} />
                    <span className="btn-content flex items-center justify-center gap-2">
                      <span>{tier.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Security & Guarantee Note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-charcoal/60 bg-white/60 px-4 py-2 rounded-full border border-moss/10">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span>Essai gratuit 14 jours pour les professionnels de Kribi sans engagement contractuel.</span>
          </div>
        </div>

      </div>
    </section>
  );
}

