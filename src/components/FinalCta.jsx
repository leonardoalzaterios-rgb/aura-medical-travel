import React from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Lock } from 'lucide-react';
import AuraLogo from './AuraLogo';

export const FinalCta = ({ onOpenLogin }) => {
  const { t } = useTranslation();

  const whatsappUrl =
    'https://wa.me/573000000000?text=Hola,%20deseo%20hablar%20con%20un%20Concierge%20de%20AURA%20Medical%20Travel';

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-aura-navy text-aura-cream overflow-hidden">
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none select-none">
        <AuraLogo variant="mark" tone="light" size="xl" className="scale-[4]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
          {t('finalcta.eyebrow')}
        </span>

        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-aura-cream leading-tight tracking-tight">
          {t('finalcta.title')}
        </h2>

        <p className="mt-5 text-base sm:text-lg text-aura-cream/80 max-w-2xl leading-relaxed">
          {t('finalcta.subtitle')}
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory font-semibold text-base px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{t('finalcta.cta_primary')}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenLogin && onOpenLogin()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent hover:bg-aura-cream/10 text-aura-cream border border-aura-cream/25 font-semibold text-base px-8 py-4 rounded-full transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4 text-aura-gold" />
            <span>{t('finalcta.cta_secondary')}</span>
          </button>
        </div>

        <p className="mt-6 text-xs text-aura-cream/70 tracking-wide">
          {t('finalcta.note')}
        </p>
      </div>
    </section>
  );
};

export default FinalCta;
