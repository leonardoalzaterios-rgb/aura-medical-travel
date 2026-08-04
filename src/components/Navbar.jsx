import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export const Navbar = ({ onOpenLogin }) => {
  const { t, i18n } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
  ];

  const currentLang = languages.find((lang) => lang.code === i18n.language) || languages[0];

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setIsLangDropdownOpen(false);
  };

  const navLinks = [
    { name: t('menu.home'), target: 'hero' },
    { name: t('menu.ecosystem'), target: 'how-it-works' },
    { name: t('menu.medical_team'), target: 'medical-team' },
    { name: t('menu.testimonials'), target: 'testimonials' },
    { name: t('menu.contact'), target: 'faq' },
  ];

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="fixed w-full z-50 top-0 left-0 bg-black/70 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo AURA */}
          <div className="flex items-center gap-3">
            <a
              href="#hero"
              onClick={(e) => handleScroll(e, 'hero')}
              className="flex items-center gap-2 text-2xl font-extrabold tracking-widest text-white focus:outline-none"
            >
              <span className="text-white">AURA</span>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                Medical
              </span>
            </a>
          </div>

          {/* Menú Central Desktop (Sin resplandores ni gradientes de fondo) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={`#${link.target}`}
                onClick={(e) => handleScroll(e, link.target)}
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Selector de Idioma & Botón Ingresar */}
          <div className="hidden md:flex items-center gap-4">
            {/* Dropdown Idioma */}
            <div className="relative">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white text-xs font-semibold transition-all duration-200"
              >
                <span>{currentLang.flag}</span>
                <span className="uppercase">{currentLang.code}</span>
                <svg
                  className={`w-3 h-3 text-zinc-400 transition-transform ${
                    isLangDropdownOpen ? 'rotate-180 text-emerald-400' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLangDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsLangDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-36 rounded-xl bg-zinc-950 border border-white/10 shadow-2xl py-2 z-20">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-xs font-medium transition-colors ${
                          currentLang.code === lang.code
                            ? 'bg-emerald-500/10 text-emerald-400 font-bold'
                            : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Botón Ingresar */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenLogin) onOpenLogin();
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm rounded-full px-6 py-2 transition-all duration-300 cursor-pointer"
            >
              {t('menu.login_button')}
            </button>
          </div>

          {/* Menú Hamburguesa Móvil */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="p-1.5 rounded-full bg-zinc-900 border border-white/10 text-white text-xs flex items-center gap-1"
            >
              <span>{currentLang.flag}</span>
              <span className="uppercase font-bold text-zinc-300">{currentLang.code}</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>

        {/* Dropdown Móvil de Idioma */}
        {isLangDropdownOpen && (
          <div className="md:hidden mt-2 p-2 rounded-xl bg-zinc-950 border border-white/10 shadow-xl flex justify-around">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${
                  currentLang.code === lang.code
                    ? 'bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20'
                    : 'text-zinc-300'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Menú Desplegable Móvil */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 p-6 rounded-2xl bg-zinc-950/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-4">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={`#${link.target}`}
                onClick={(e) => handleScroll(e, link.target)}
                className="text-zinc-300 hover:text-white font-medium text-base py-1"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  if (onOpenLogin) onOpenLogin();
                }}
                className="w-full flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-full py-3 transition-colors shadow-lg cursor-pointer"
              >
                {t('menu.login_button')}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
