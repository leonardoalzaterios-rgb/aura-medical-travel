import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle } from 'lucide-react';
import AuraLogo from './AuraLogo';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-aura-navy border-t border-aura-gold/25 text-aura-cream/80 text-sm py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Columna 1: Logo Oficial AURA + Descripción */}
          <div className="space-y-4">
            <AuraLogo variant="light" size="sm" showTagline />
            <p className="text-aura-cream/70 text-sm leading-relaxed">
              {t('footer.about')}
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h3 className="text-aura-cream font-semibold text-xs mb-4 tracking-[0.18em] uppercase text-aura-gold">
              {t('footer.quick_links')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#hero" className="hover:text-aura-cream transition-colors">
                  {t('menu.home')}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-aura-cream transition-colors">
                  {t('menu.how_it_works')}
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="hover:text-aura-cream transition-colors">
                  {t('menu.ecosystem')}
                </a>
              </li>
              <li>
                <a href="#medical-team" className="hover:text-aura-cream transition-colors">
                  {t('menu.medical_team')}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-aura-cream transition-colors">
                  {t('menu.faq')}
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Transparencia Legal */}
          <div>
            <h3 className="font-semibold text-xs mb-4 tracking-[0.18em] uppercase text-aura-gold">
              {t('footer.legal')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#legal-trust" className="hover:text-aura-cream transition-colors">
                  {t('footer.terms')}
                </a>
              </li>
              <li>
                <a href="#legal-trust" className="hover:text-aura-cream transition-colors">
                  {t('footer.privacy')}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-aura-cream/60 leading-relaxed">
              {t('footer.legal_note')}
            </p>
          </div>

          {/* Columna 4: Contacto Directo */}
          <div>
            <h3 className="font-semibold text-xs mb-4 tracking-[0.18em] uppercase text-aura-gold">
              {t('footer.contact')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:concierge@auramedicaltravel.com"
                  className="inline-flex items-center gap-2.5 hover:text-aura-cream transition-colors"
                >
                  <Mail className="w-4 h-4 text-aura-gold shrink-0" />
                  <span>concierge@auramedicaltravel.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/573000000000?text=Hola,%20deseo%20hablar%20con%20un%20Concierge%20de%20AURA%20Medical%20Travel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-aura-cream transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-aura-gold shrink-0" />
                  <span>WhatsApp Concierge 24/7</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-aura-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-aura-cream/60">
          <p>{t('footer.copyright')}</p>
          <p>ES · EN · PT</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
