import React from 'react';
import './i18n';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import HowItWorks from './components/HowItWorks';
import AllInclusiveDetails from './components/AllInclusiveDetails';
import MedicalTeam from './components/MedicalTeam';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCta from './components/FinalCta';
import LeadMagnet from './components/LeadMagnet';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-emerald-500 selection:text-white font-sans antialiased">
      <Navbar />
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
    </div>
  );
}

export default App;
