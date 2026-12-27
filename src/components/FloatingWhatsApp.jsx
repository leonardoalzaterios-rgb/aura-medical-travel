import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp = () => {
  const whatsappUrl =
    'https://wa.me/573000000000?text=Hola,%20deseo%20hablar%20con%20un%20Concierge%20de%20AURA%20Medical%20Travel';

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hablar con Concierge por WhatsApp"
        className="relative group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory border border-aura-gold/40 shadow-xl shadow-aura-navy/25 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide pr-1">
          Concierge WhatsApp
        </span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
