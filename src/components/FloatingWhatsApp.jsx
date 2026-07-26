import React from 'react';

export const FloatingWhatsApp = () => {
  const whatsappUrl =
    'https://wa.me/573000000000?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20Aura%20Medical%20Travel';

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="relative group flex items-center justify-center p-4 rounded-full bg-[#25D366] text-white shadow-[0_0_25px_rgba(37,211,102,0.6)] hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none"
      >
        {/* Ring sutil palpitante de fondo */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/50 animate-ping pointer-events-none" />

        {/* Ícono Oficial de WhatsApp SVG */}
        <svg
          className="w-7 h-7 fill-current relative z-10"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.14 4.162 4.163-1.093z" />
        </svg>

        {/* Tooltip informativo al hacer hover */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap bg-zinc-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/10 shadow-xl">
          ¿Hablas con un Concierge?
        </span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
