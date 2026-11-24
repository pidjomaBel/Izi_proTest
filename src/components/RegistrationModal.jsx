import React, { useState } from 'react';
import { X, CheckCircle2, Package, MapPin, Phone, Building, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function RegistrationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    zone: 'Port Autonome de Kribi',
    shipmentType: 'Colis express < 2h',
    volume: '1 à 5 courses / semaine',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [trackingToken, setTrackingToken] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate instant secure registration & token generation
    setTimeout(() => {
      const generatedToken = `LX-${Math.floor(1000 + Math.random() * 9000)}-KRIBI`;
      setTrackingToken(generatedToken);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal/80 backdrop-blur-md transition-opacity duration-300"
        onClick={handleReset}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-xl bg-white text-charcoal rounded-[2.5rem] shadow-2xl border border-moss/15 overflow-hidden z-10 transition-all duration-300 my-auto">
        
        {/* Top Header Banner */}
        <div className="bg-moss text-cream px-6 sm:px-8 py-5 flex items-center justify-between border-b border-moss-700">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-clay animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-cream/90 font-semibold">
              Inscription Prioritaire · Kribi
            </span>
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-full text-cream/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          /* Confirmation Success Screen */
          <div className="p-8 sm:p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="font-sans font-bold text-2xl sm:text-3xl text-charcoal">
                Compte d'Essai Activé !
              </h3>
              <p className="mt-2 text-sm text-charcoal/70 max-w-md mx-auto">
                Bienvenue sur LivrExpress. Vos <strong>5 premières courses express &lt; 2h</strong> à Kribi sont créditées et prêtes à être déclenchées.
              </p>
            </div>

            {/* Generated Privilege Token */}
            <div className="p-5 rounded-2xl bg-cream border border-moss/20 max-w-sm mx-auto text-left space-y-2">
              <div className="text-xs font-mono text-charcoal/50 uppercase">
                Jeton Privilège Activé
              </div>
              <div className="font-mono text-lg font-bold text-clay tracking-wider">
                {trackingToken}
              </div>
              <div className="text-[11px] text-charcoal/60">
                Zone de base : <strong>{formData.zone}</strong>
              </div>
            </div>

            <div className="pt-2 text-xs font-mono text-charcoal/60 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>Un coordinateur dispatch vous contacte sur WhatsApp ({formData.phone || '+237...'})</span>
            </div>

            <button
              onClick={handleReset}
              className="btn-magnetic w-full py-3.5 rounded-full bg-clay text-white font-semibold text-sm shadow-lg shadow-clay/20"
            >
              <span className="btn-slide bg-moss" />
              <span className="btn-content">Accéder à mon espace de livraison</span>
            </button>
          </div>
        ) : (
          /* Registration Form Screen */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-sans font-bold text-2xl sm:text-3xl text-charcoal tracking-tight">
                Commencer l'essai 14 jours
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Activez votre accès d'expédition express en moins de 2 minutes pour Kribi et le Port.
              </p>
            </div>

            <div className="space-y-4">
              {/* Full Name & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-mono font-semibold text-charcoal/80 mb-1">
                    NOM & PRÉNOM *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Jean Mballa"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-moss/20 bg-cream-50 text-sm focus:outline-none focus:ring-2 focus:ring-clay/50 font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-semibold text-charcoal/80 mb-1">
                    ENTREPRISE / COMMERCE
                  </label>
                  <input
                    type="text"
                    placeholder="ex: Hôtel des Palmiers"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-moss/20 bg-cream-50 text-sm focus:outline-none focus:ring-2 focus:ring-clay/50 font-sans"
                  />
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-mono font-semibold text-charcoal/80 mb-1">
                  NUMÉRO WHATSAPP / TÉLÉPHONE *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal/50 text-sm font-mono">
                    +237
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="6XX XX XX XX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-16 pr-3.5 py-2.5 rounded-xl border border-moss/20 bg-cream-50 text-sm focus:outline-none focus:ring-2 focus:ring-clay/50 font-mono"
                  />
                </div>
                <p className="text-[11px] text-charcoal/50 mt-1 font-mono">
                  Pour recevoir le lien GPS télémétrique direct de vos courses.
                </p>
              </div>

              {/* Zone in Kribi */}
              <div>
                <label className="block text-xs font-mono font-semibold text-charcoal/80 mb-1">
                  ZONE PRINCIPALE D'EXPÉDITION À KRIBI *
                </label>
                <select
                  value={formData.zone}
                  onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-moss/20 bg-cream-50 text-sm focus:outline-none focus:ring-2 focus:ring-clay/50 font-sans"
                >
                  <option value="Port Autonome de Kribi">Port Autonome de Kribi (Mboro)</option>
                  <option value="Centre-Ville & Grand Marché">Centre-Ville & Grand Marché</option>
                  <option value="Débarcadère Mboa Manga">Débarcadère Mboa Manga</option>
                  <option value="Grand Batanga & Hôtels">Grand Batanga & Zone Hôtelière</option>
                  <option value="Chutes de la Lobé & Environs">Chutes de la Lobé & Environs</option>
                  <option value="Zone Industrielle & Logistique">Zone Industrielle & Logistique</option>
                  <option value="Autre secteur Kribi">Autre secteur de Kribi</option>
                </select>
              </div>

              {/* Type of shipment */}
              <div>
                <label className="block text-xs font-mono font-semibold text-charcoal/80 mb-1">
                  NATURE DE VOS COLIS HABITUELS
                </label>
                <select
                  value={formData.shipmentType}
                  onChange={(e) => setFormData({ ...formData, shipmentType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-moss/20 bg-cream-50 text-sm focus:outline-none focus:ring-2 focus:ring-clay/50 font-sans"
                >
                  <option value="Colis express < 2h">Colis express & marchandises (&lt; 2h)</option>
                  <option value="Plis urgents & documents bancaires">Plis confidentiels & documents officiels</option>
                  <option value="Produits frais & maritimes">Produits frais, poissons & crevettes de Kribi</option>
                  <option value="Pièces industrielles & outillage port">Pièces de rechange & matériel portuaire</option>
                  <option value="Commandes e-commerce & boutiques">Commandes clients e-commerce / WhatsApp</option>
                </select>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-magnetic w-full py-4 rounded-full bg-clay text-white font-semibold text-sm tracking-wide shadow-xl shadow-clay/25 flex items-center justify-center gap-2"
              >
                <span className="btn-slide bg-moss" />
                <span className="btn-content flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <span>Génération de votre accès Kribi...</span>
                  ) : (
                    <>
                      <span>Valider mon inscription gratuite</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </span>
              </button>

              <div className="flex items-center justify-center gap-2 mt-3 text-[11px] font-mono text-charcoal/60">
                <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                <span>Aucune carte bancaire requise · Annulation libre</span>
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

