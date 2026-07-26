import React from 'react';
import { useTranslation } from 'react-i18next';

export const FinalCta = () => {
  const { t } = useTranslation();

  const whatsappUrl =
    'https://wa.me/573000000000?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20Aura%20Medical%20Travel';

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-t border-white/5 overflow-hidden">
      {/* Resplandor neutro sutil */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center justify-center">
        {/* Título */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
          {t('finalcta.title')}
        </h2>

        {/* Subtítulo */}
        <p className="mt-6 text-lg sm:text-xl text-zinc-400 font-light max-w-2xl">
          {t('finalcta.subtitle')}
        </p>

        {/* Botón WhatsApp Sólido */}
        <div className="mt-8 flex flex-col items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none"
          >
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.14 4.162 4.163-1.093z" />
            </svg>
            <span>{t('hero_cta')}</span>
          </a>

          {/* Texto de Urgencia */}
          <p className="mt-4 text-xs font-semibold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t('finalcta.urgency')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
