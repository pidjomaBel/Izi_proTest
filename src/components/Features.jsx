import React, { useState, useEffect, useRef } from 'react';
import { 
  Layers, 
  Terminal, 
  CalendarClock, 
  Radio, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  MousePointer, 
  RotateCw,
  Sparkles
} from 'lucide-react';

export default function Features({ onOpenRegistration }) {
  /* ==============================================================
     CARTE 1 : MÉLANGEUR DIAGNOSTIQUE (Argument 1: Vitesse < 2h)
     3 cartes superposées qui cyclent verticalement avec un rebond élastique
     ============================================================== */
  const initialCards = [
    {
      id: 'c1',
      code: 'TR-01',
      dest: 'Port Autonome Kribi → Centre Urbain',
      eta: '28 min',
      distance: '14.2 km',
      statut: 'En cours de transit',
      badge: 'Priorité Alpha',
      color: 'bg-moss text-cream',
    },
    {
      id: 'c2',
      code: 'TR-02',
      dest: 'Mboa Manga → Complexe Hôtelier Batanga',
      eta: '43 min',
      distance: '21.0 km',
      statut: 'En approche finale',
      badge: 'Chrono Flotte',
      color: 'bg-cream-100 text-charcoal border border-moss/10',
    },
    {
      id: 'c3',
      code: 'TR-03',
      dest: 'Chutes de la Lobé → Résidence Éco-Lodge',
      eta: '17 min',
      distance: '8.4 km',
      statut: 'Attribution immédiate',
      badge: 'Enlèvement Éclair',
      color: 'bg-clay/10 text-charcoal border border-clay/20',
    },
  ];

  const [cards, setCards] = useState(initialCards);

  const cycleCards = () => {
    setCards((prev) => {
      const copy = [...prev];
      const last = copy.pop();
      copy.unshift(last);
      return copy;
    });
  };

  useEffect(() => {
    const interval = setInterval(cycleCards, 3200);
    return () => clearInterval(interval);
  }, []);

  /* ==============================================================
     CARTE 2 : MACHINE À ÉCRIRE TÉLÉMÉTRIE (Argument 2: Télémétrie direct)
     Monospace live telemetry typing character by character
     ============================================================== */
  const telemetryLogs = [
    'CONNEXION SATELLITE KRIBI-01 ÉTABLIE...',
    'VECTEUR ASSIGNÉ : COURSIER #K-209 [MOTO-ÉLECTRIQUE]',
    'LOCALISATION : 2°56\'18"N 9°54\'40"E (AXE MARITIME)',
    'VÉLOCITÉ INSTANTANÉE : 46.8 KM/H — CONDITIONS OPTIMALES',
    'COLIS #LX-8492 SCELLÉ SOUS PROTOCOLE CRYPTO-QR',
    'ARRIVÉE ESTIMÉE : 18 MIN 42 SEC [MARGE : ± 2 MIN]',
    'TÉLÉMÉTRIE NOMINALE. TRANSMISSION SANS PERTE.',
  ];

  const [logIndex, setLogIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentLine = telemetryLogs[logIndex];
    if (charIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + currentLine[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 35);
      return () => clearTimeout(timeout);
    } else {
      const lineTimeout = setTimeout(() => {
        setCharIndex(0);
        setDisplayText('');
        setLogIndex((prev) => (prev + 1) % telemetryLogs.length);
      }, 1800);
      return () => clearTimeout(lineTimeout);
    }
  }, [charIndex, logIndex]);

  /* ==============================================================
     CARTE 3 : PLANIFICATEUR PROTOCOLE CURSEUR (Argument 3: 7j/7)
     Grille L M M J V S D avec curseur SVG autonome & interactif
     ============================================================== */
  const days = [
    { key: 'L', label: 'Lun' },
    { key: 'M', label: 'Mar' },
    { key: 'Me', label: 'Mer' },
    { key: 'J', label: 'Jeu' },
    { key: 'V', label: 'Ven' },
    { key: 'S', label: 'Sam' },
    { key: 'D', label: 'Dim' },
  ];

  const [activeDay, setActiveDay] = useState('V');
  const [cursorPos, setCursorPos] = useState({ x: 65, y: 35, clicking: false });
  const [slotSaved, setSlotSaved] = useState(false);

  useEffect(() => {
    // Autonomous choreography simulating cursor moving and clicking
    const sequence = [
      // 1. Move to "Ven"
      () => setCursorPos({ x: 66, y: 36, clicking: false }),
      // 2. Press "Ven"
      () => {
        setCursorPos({ x: 66, y: 36, clicking: true });
        setActiveDay('V');
      },
      // 3. Move to Save Button
      () => setCursorPos({ x: 50, y: 84, clicking: false }),
      // 4. Click Save
      () => {
        setCursorPos({ x: 50, y: 84, clicking: true });
        setSlotSaved(true);
      },
      // 5. Idle and reset
      () => {
        setCursorPos({ x: 20, y: 25, clicking: false });
        setSlotSaved(false);
      },
    ];

    let step = 0;
    const interval = setInterval(() => {
      sequence[step]();
      step = (step + 1) % sequence.length;
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="fonctionnalites" className="py-24 md:py-32 bg-cream text-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-moss/10 text-moss font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Radio className="w-3.5 h-3.5 text-clay animate-pulse" />
            <span>Artefacts Fonctionnels Interactifs</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-charcoal">
            Un instrument de transport conçu pour Kribi.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal/70 leading-relaxed">
            Trois composantes logicielles actives garantissant une réactivité en temps réel, 
            du chargement portuaire jusqu'à la remise en main propre.
          </p>
        </div>

        {/* 3 Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* =========================================================
              CARTE 1 : MÉLANGEUR DIAGNOSTIQUE
             ========================================================= */}
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-7 sm:p-8 border border-moss/10 shadow-xl shadow-moss/5 flex flex-col justify-between relative overflow-hidden group">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-clay tracking-wider uppercase">
                  Argument 01 // Vélocité &lt; 2h
                </span>
                <button
                  onClick={cycleCards}
                  title="Cycler manuellement les routes"
                  className="interactive-lift p-1.5 rounded-full bg-cream hover:bg-moss/15 text-moss transition-colors"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-sans font-bold text-2xl tracking-tight text-charcoal">
                Mélangeur Diagnostique
              </h3>
              <p className="text-sm text-charcoal/70 mt-1 leading-snug">
                Rotation continue des corridors de transit prioritaires de Kribi avec réajustement dynamique.
              </p>
            </div>

            {/* Stacked Cards Area */}
            <div className="relative h-64 w-full flex items-center justify-center my-4">
              {cards.map((item, index) => {
                // Stack styles based on array index
                const isTop = index === 0;
                const isMid = index === 1;
                const isBottom = index === 2;

                const translateY = isTop ? '0px' : isMid ? '24px' : '48px';
                const scale = isTop ? 1 : isMid ? 0.94 : 0.88;
                const zIndex = isTop ? 30 : isMid ? 20 : 10;
                const opacity = isTop ? 1 : isMid ? 0.85 : 0.6;

                return (
                  <div
                    key={item.id}
                    style={{
                      transform: `translateY(${translateY}) scale(${scale})`,
                      zIndex,
                      opacity,
                      transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                    className={`absolute inset-x-0 top-2 p-5 rounded-[2rem] shadow-lg ${item.color}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider">
                        {item.code}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-0.5 rounded-full bg-black/10">
                        <Clock className="w-3 h-3" />
                        {item.eta}
                      </span>
                    </div>
                    <div className="font-sans font-bold text-sm sm:text-base leading-tight mb-2">
                      {item.dest}
                    </div>
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-current/10">
                      <span className="font-medium">{item.statut}</span>
                      <span className="font-mono">{item.distance}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-moss/10 flex items-center justify-between text-xs font-mono text-charcoal/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                Algorithme rebond actif
              </span>
              <span>Rafraîchissement 3s</span>
            </div>
          </div>

          {/* =========================================================
              CARTE 2 : MACHINE À ÉCRIRE TÉLÉMÉTRIE
             ========================================================= */}
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-7 sm:p-8 border border-moss/10 shadow-xl shadow-moss/5 flex flex-col justify-between relative overflow-hidden">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-clay tracking-wider uppercase">
                  Argument 02 // Télémétrie Direct
                </span>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-clay/10 text-clay font-mono text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-clay animate-ping" />
                  <span>Flux en Direct</span>
                </div>
              </div>
              <h3 className="font-sans font-bold text-2xl tracking-tight text-charcoal">
                Télémétrie Vectorielle
              </h3>
              <p className="text-sm text-charcoal/70 mt-1 leading-snug">
                Transmission instantanée des coordonnées GPS, de la vitesse et du sceau de température à Kribi.
              </p>
            </div>

            {/* Typewriter Terminal Window */}
            <div className="my-3 p-5 rounded-[2rem] bg-charcoal text-cream font-mono text-xs flex flex-col justify-between h-64 border border-moss-700 shadow-inner">
              <div className="flex items-center justify-between pb-3 border-b border-charcoal-border text-cream/40 text-[11px]">
                <span>TERMINAL LIVREXPRESS-KRIBI</span>
                <span>BAUD 115200</span>
              </div>

              <div className="py-3 flex-1 overflow-hidden flex flex-col justify-center">
                <div className="text-cream/50 text-[11px] mb-1">
                  // LOG STREAM CANAL 04
                </div>
                <div className="text-cream font-mono text-xs leading-relaxed min-h-[48px]">
                  {displayText}
                  <span className="inline-block w-2 h-3.5 bg-clay ml-1 animate-pulse align-middle" />
                </div>
              </div>

              {/* Live Signal Oscilloscope line */}
              <div className="pt-2 border-t border-charcoal-border flex items-center justify-between text-cream/60 text-[10px]">
                <div className="flex items-center gap-1.5">
                  <Radio className="w-3 h-3 text-clay" />
                  <span>GPS 2.56°N · 9.54°E</span>
                </div>
                <span className="text-green-400 font-semibold">PAQUET SCELLÉ</span>
              </div>
            </div>

            <div className="pt-4 border-t border-moss/10 flex items-center justify-between text-xs font-mono text-charcoal/60">
              <span>Fréquence 44.1 Hz</span>
              <span className="text-clay font-medium">Précision 99.98%</span>
            </div>
          </div>

          {/* =========================================================
              CARTE 3 : PLANIFICATEUR PROTOCOLE CURSEUR
             ========================================================= */}
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-7 sm:p-8 border border-moss/10 shadow-xl shadow-moss/5 flex flex-col justify-between relative overflow-hidden">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-clay tracking-wider uppercase">
                  Argument 03 // 7 Jours sur 7
                </span>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-moss/10 text-moss font-semibold">
                  24/7 Autonome
                </span>
              </div>
              <h3 className="font-sans font-bold text-2xl tracking-tight text-charcoal">
                Planificateur Protocole
              </h3>
              <p className="text-sm text-charcoal/70 mt-1 leading-snug">
                Grille opérationnelle continue. Automatisation des fenêtres d'enlèvement et de réception côtière.
              </p>
            </div>

            {/* Weekly Grid with Autonomous Cursor Overlay */}
            <div className="relative my-3 p-5 rounded-[2rem] bg-cream-50 border border-moss/10 h-64 flex flex-col justify-between">
              
              <div>
                <div className="text-xs font-mono text-charcoal/50 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Sélectionner le jour d'expédition</span>
                  <span className="text-clay font-semibold">Kribi 7j/7</span>
                </div>

                {/* Day selector buttons */}
                <div className="grid grid-cols-7 gap-1.5 text-center">
                  {days.map((d) => {
                    const isSelected = activeDay === d.key;
                    return (
                      <button
                        key={d.key}
                        onClick={() => setActiveDay(d.key)}
                        className={`py-2 rounded-xl text-xs font-mono transition-all duration-300 ${
                          isSelected
                            ? 'bg-clay text-white shadow-md shadow-clay/20 scale-105 font-bold'
                            : 'bg-white text-charcoal/70 hover:bg-moss/10'
                        }`}
                      >
                        <div className="text-[10px] opacity-70">{d.label}</div>
                        <div className="font-bold text-xs">{d.key}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time slot indicator */}
              <div className="p-3 rounded-xl bg-white border border-moss/10 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CalendarClock className="w-4 h-4 text-clay" />
                  <span className="font-medium text-charcoal">Fenêtre Express : 14h00 – 16h00</span>
                </div>
                <span className="font-mono text-[10px] text-moss bg-moss/10 px-2 py-0.5 rounded-full font-bold">
                  2H SLA
                </span>
              </div>

              {/* Save Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={onOpenRegistration}
                  className={`w-full py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-sm cursor-pointer ${
                    slotSaved
                      ? 'bg-moss text-cream'
                      : 'bg-charcoal text-white hover:bg-moss'
                  }`}
                >
                  {slotSaved ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      <span>Créneau Enregistré à Kribi</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-clay" />
                      <span>Planifier &middot; Commencer l'essai</span>
                    </>
                  )}
                </button>
              </div>

              {/* Autonomous Animated SVG Cursor */}
              <div
                style={{
                  top: `${cursorPos.y}%`,
                  left: `${cursorPos.x}%`,
                  transform: `translate(-50%, -50%) scale(${cursorPos.clicking ? 0.85 : 1})`,
                  transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
                className="pointer-events-none absolute z-40 drop-shadow-md"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-clay"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.5 3.5L10.5 20.5L13.5 13.5L20.5 10.5L4.5 3.5Z"
                    fill="#CC5833"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

            </div>

            <div className="pt-4 border-t border-moss/10 flex items-center justify-between text-xs font-mono text-charcoal/60">
              <span>Réservation instantanée</span>
              <span className="text-moss font-semibold">Zéro friction</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

