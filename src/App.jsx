import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Manifesto from './components/Manifesto';
import Protocol from './components/Protocol';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  useEffect(() => {
    // Refresh ScrollTrigger after initial mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const openRegistration = () => setIsRegistrationOpen(true);
  const closeRegistration = () => setIsRegistrationOpen(false);

  return (
    <div className="relative min-h-screen bg-cream text-charcoal font-sans selection:bg-clay selection:text-white">
      {/* Floating Island Navbar */}
      <Navbar onOpenRegistration={openRegistration} />

      <main>
        {/* Opening Shot Hero with safe clearance from navbar and coastal city port banner */}
        <Hero onOpenRegistration={openRegistration} />

        {/* Functional Interactive Software Artifacts */}
        <Features onOpenRegistration={openRegistration} />

        {/* Philosophy Manifest with Coastal Port Parallax Texture & Contrasting Statements */}
        <Manifesto />

        {/* Sticky Stacked Archive Protocol with GSAP pin: true */}
        <Protocol />

        {/* 3-Tier Membership & Pricing with Featured Middle Card */}
        <Pricing onOpenRegistration={openRegistration} />
      </main>

      {/* Deep Dark Rounded Footer with Live System Operational Indicator */}
      <Footer />

      {/* Registration & Trial Modal Form */}
      <RegistrationModal isOpen={isRegistrationOpen} onClose={closeRegistration} />
    </div>
  );
}
