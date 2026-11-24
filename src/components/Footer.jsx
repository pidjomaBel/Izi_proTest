import React from 'react';
import { ArrowUpRight, Radio, Shield, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-charcoal text-cream rounded-t-[3.5rem] sm:rounded-t-[4rem] border-t border-white/10 pt-20 pb-12 px-6 sm:px-12 lg:px-20 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-moss-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-clay/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Top Operational Status Banner */}
        <div className="mb-16 pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
            <span className="font-mono text-xs sm:text-sm tracking-wider uppercase text-green-400 font-semibold">
              SYSTÈME OPÉRATIONNEL — RÉSEAU KRIBI 100% ACTIF
            </span>
          </div>

          <div className="font-mono text-xs text-cream/50">
            LATENCE RÉSEAU : 38ms · RADAR CÔTIER ON
          </div>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-12 mb-16">
          
          {/* Brand Info & Mission (Col 1 & 2) */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-clay" />
              <span className="font-sans font-extrabold text-2xl tracking-tight text-white">
                LivrExpress<span className="text-clay font-mono text-base ml-0.5">.2h</span>
              </span>
            </div>
            
            <p className="font-sans text-sm text-cream/70 leading-relaxed max-w-md">
              L'artère logistique haute vélocité du bassin de Kribi. 
              Chaque seconde est mesurée, chaque trajet optimisé au profit des commerces, des industries portuaires et des citoyens.
            </p>

            <div className="pt-2 flex flex-col gap-2 font-mono text-xs text-cream/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-clay" />
                <span>Base Opérationnelle : Boulevard Maritime, Kribi, Cameroun</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-clay" />
                <span>Dispatch Direct : +237 690 00 00 00</span>
              </div>
            </div>
          </div>

          {/* Navigation Column 1: Solutions */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-clay font-semibold mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <a href="#fonctionnalites" className="hover:text-white interactive-lift inline-block">
                  Express 120 Minutes
                </a>
              </li>
              <li>
                <a href="#protocole" className="hover:text-white interactive-lift inline-block">
                  Corridor Port de Kribi
                </a>
              </li>
              <li>
                <a href="#fonctionnalites" className="hover:text-white interactive-lift inline-block">
                  Télémétrie & Preuve QR
                </a>
              </li>
              <li>
                <a href="#tarification" className="hover:text-white interactive-lift inline-block">
                  Contrats Commerçants
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white interactive-lift inline-block">
                  Flotte Éco-Responsable
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2: Territoire Kribi */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-clay font-semibold mb-4">
              Zone Côtière
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li><span className="text-cream/90 font-medium">Port en Eaux Profondes</span></li>
              <li><span>Mboa Manga Débarcadère</span></li>
              <li><span>Centre Urbain & Marché</span></li>
              <li><span>Chutes de la Lobé</span></li>
              <li><span>Complexe Grand Batanga</span></li>
            </ul>
          </div>

          {/* Navigation Column 3: Légal & Sécurité */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-clay font-semibold mb-4">
              Gouvernance
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <a href="#" className="hover:text-white interactive-lift inline-block">
                  SLA 120min Contractuel
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white interactive-lift inline-block">
                  Assurance Marchandises
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white interactive-lift inline-block">
                  Sécurité Données GPS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white interactive-lift inline-block">
                  Mentions Légales
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white interactive-lift inline-block">
                  Charte Déontologique
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Credit */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cream/50">
          <div>
            © {new Date().getFullYear()} LivrExpress Kribi S.A.R.L. Tous droits réservés.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-cream cursor-pointer">CAMEROUN · GOLFE DE GUINÉE</span>
            <span className="text-clay">PRECISION LOGISTICS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

