import React, { useState } from 'react';
import '../i18n';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import TrustBar from '../components/TrustBar';
import HowItWorks from '../components/HowItWorks';
import AllInclusiveDetails from '../components/AllInclusiveDetails';
import LegalTrustSection from '../components/LegalTrustSection';
import EcosystemSection from '../components/EcosystemSection';
import MedicalTeam from '../components/MedicalTeam';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import FinalCta from '../components/FinalCta';
import LeadMagnet from '../components/LeadMagnet';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import LoginModal from '../components/LoginModal';

export function LandingPage() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const openLogin = () => setIsLoginModalOpen(true);

  return (
    <div className="min-h-screen bg-aura-cream text-aura-ink selection:bg-aura-jade selection:text-aura-ivory font-sans antialiased">
      <Navbar onOpenLogin={openLogin} />
      <main>
        <HeroSection onOpenLogin={openLogin} />
        <TrustBar />
        <HowItWorks />
        <LegalTrustSection />
        <EcosystemSection onOpenLogin={openLogin} />
        <AllInclusiveDetails />
        <MedicalTeam />
        <Testimonials />
        <FAQ />
        <FinalCta onOpenLogin={openLogin} />
        <LeadMagnet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}

export default LandingPage;
