import React from 'react';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-black border-t border-white/5 text-zinc-400 text-sm py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Columna 1: Logo AURA + Descripción */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-2xl font-extrabold tracking-widest text-white">
              <span className="text-white">AURA</span>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                Medical
              </span>
            </div>
            <p className="text-zinc-400 font-light text-sm leading-relaxed">
              {t('footer.about')}
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wider uppercase">
              {t('footer.quick_links')}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="hover:text-white transition-colors duration-200">
                  {t('menu.home')}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors duration-200">
                  {t('menu.services')}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-200">
                  {t('menu.contact')}
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Legal */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wider uppercase">
              {t('footer.legal')}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200">
                  {t('footer.terms')}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200">
                  {t('footer.privacy')}
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wider uppercase">
              {t('footer.contact')}
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:contact@auratourism.co" className="hover:text-white transition-colors duration-200">
                  contact@auratourism.co
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>💬</span>
                <a
                  href="https://wa.me/573000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                >
                  +57 300 000 0000
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Centrado */}
        <div className="pt-8 border-t border-white/5 text-center text-xs text-zinc-500">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
