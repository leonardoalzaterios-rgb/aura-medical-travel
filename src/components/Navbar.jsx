import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown, Menu, X, Lock } from 'lucide-react';
import AuraLogo from './AuraLogo';

export const Navbar = ({ onOpenLogin }) => {
  const { t, i18n } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const languages = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
    { code: 'pt', name: 'Português' },
  ];

  const currentLang =
    languages.find((lang) => i18n.language?.startsWith(lang.code)) || languages[0];

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setIsLangDropdownOpen(false);
  };

  const navLinks = [
    { name: t('menu.how_it_works'), target: 'how-it-works' },
    { name: t('menu.trust'), target: 'legal-trust' },
    { name: t('menu.ecosystem'), target: 'ecosystem' },
    { name: t('menu.medical_team'), target: 'medical-team' },
    { name: t('menu.faq'), target: 'faq' },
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
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
        isScrolled
          ? 'bg-aura-cream/95 backdrop-blur-md border-b border-aura-border shadow-sm'
          : 'bg-aura-cream/80 backdrop-blur-sm border-b border-aura-border/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official AURA Logo */}
          <a
            href="#hero"
            onClick={(e) => handleScroll(e, 'hero')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-aura-jade rounded-lg"
          >
            <AuraLogo variant="dark" size="sm" showTagline />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleScroll(e, link.target)}
                className="text-sm font-medium text-aura-slate hover:text-aura-navy transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-aura-ivory border border-aura-border text-aura-ink hover:border-aura-gold text-xs font-semibold transition-colors cursor-pointer"
                aria-label="Seleccionar idioma"
              >
                <Globe className="w-3.5 h-3.5 text-aura-jade" />
                <span className="uppercase tracking-wider">{currentLang.code}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-aura-slate transition-transform ${
                    isLangDropdownOpen ? 'rotate-180 text-aura-jade' : ''
                  }`}
                />
              </button>

              {isLangDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsLangDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-36 rounded-xl bg-aura-ivory border border-aura-border shadow-xl py-1.5 z-20">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full flex items-center justify-between px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          currentLang.code === lang.code
                            ? 'bg-aura-jade/10 text-aura-jade font-semibold'
                            : 'text-aura-ink hover:bg-aura-cream'
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="uppercase text-[10px] opacity-70">{lang.code}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Portal Access CTA */}
            <button
              type="button"
              onClick={() => onOpenLogin && onOpenLogin()}
              className="inline-flex items-center gap-2 bg-aura-navy hover:bg-aura-navy-soft text-aura-cream font-semibold text-xs tracking-wide rounded-full px-5 py-2.5 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-aura-gold" />
              <span>{t('menu.login_button')}</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="px-2.5 py-1.5 rounded-full bg-aura-ivory border border-aura-border text-aura-ink text-xs font-semibold flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5 text-aura-jade" />
              <span className="uppercase">{currentLang.code}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-aura-ivory border border-aura-border text-aura-navy"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Language Dropdown */}
        {isLangDropdownOpen && (
          <div className="md:hidden pb-3 flex justify-center gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleLanguageChange(lang.code)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  currentLang.code === lang.code
                    ? 'bg-aura-jade text-aura-ivory border-aura-jade'
                    : 'bg-aura-ivory text-aura-ink border-aura-border'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        )}

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden mb-4 p-5 rounded-2xl bg-aura-ivory border border-aura-border shadow-xl flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleScroll(e, link.target)}
                className="text-aura-ink hover:text-aura-jade font-medium text-sm py-1.5 border-b border-aura-border/50 last:border-b-0"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenLogin) onOpenLogin();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-aura-navy text-aura-cream font-semibold text-sm rounded-full py-3 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4 text-aura-gold" />
              <span>{t('menu.login_button')}</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
