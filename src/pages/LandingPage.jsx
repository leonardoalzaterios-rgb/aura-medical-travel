import React, { useState } from 'react';
import '../i18n';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import TrustBar from '../components/TrustBar';
import HowItWorks from '../components/HowItWorks';
import AllInclusiveDetails from '../components/AllInclusiveDetails';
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

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-emerald-500 selection:text-white font-sans antialiased">
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />
      <main>
        <HeroSection />
        <TrustBar />
        <HowItWorks />
        <AllInclusiveDetails />
        <MedicalTeam />
        <Testimonials />
        <FAQ />
        <FinalCta />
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
