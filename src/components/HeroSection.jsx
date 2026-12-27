import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageCircle, Lock, ShieldCheck, Receipt, Activity } from 'lucide-react';
import AuraLogo from './AuraLogo';

export const HeroSection = ({ onOpenLogin }) => {
  const { t } = useTranslation();

  const whatsappUrl =
    'https://wa.me/573000000000?text=Hola,%20deseo%20hablar%20con%20un%20Concierge%20de%20AURA%20Medical%20Travel';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 bg-aura-cream overflow-hidden"
    >
      {/* Subtle Brand Watermark & Ambient Warmth */}
      <div className="absolute -right-24 -top-16 opacity-[0.04] pointer-events-none select-none">
        <AuraLogo variant="mark" tone="dark" size="xl" className="scale-[4.5]" />
      </div>
      <div className="absolute left-1/4 top-24 w-96 h-96 bg-aura-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Eyebrow Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aura-ivory border border-aura-gold/40 text-aura-navy text-xs font-semibold tracking-wider uppercase shadow-xs">
                <span className="w-2 h-2 rounded-full bg-aura-jade animate-pulse" />
                {t('hero.badge')}
              </span>
            </motion.div>

            {/* Editorial Serif Display Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-aura-navy leading-[1.1] tracking-tight"
            >
              {t('hero.title')}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-aura-slate leading-relaxed max-w-2xl"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory font-semibold text-sm sm:text-base px-7 py-4 rounded-full shadow-lg shadow-aura-jade/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t('hero.cta_primary')}</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenLogin && onOpenLogin()}
                className="inline-flex items-center justify-center gap-2 bg-aura-ivory hover:bg-aura-navy hover:text-aura-cream text-aura-navy border border-aura-navy/20 font-semibold text-sm sm:text-base px-7 py-4 rounded-full transition-all duration-300 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-aura-gold" />
                <span>{t('hero.cta_secondary')}</span>
              </button>
            </motion.div>

            {/* Live Concierge Indicator */}
            <motion.div
              variants={itemVariants}
              className="mt-6 inline-flex items-center gap-2.5 text-xs font-medium text-aura-slate"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aura-jade opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-aura-jade" />
              </span>
              <span>{t('hero.status_live')}</span>
            </motion.div>
          </motion.div>

          {/* Visual Hospitality & Live Status Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-aura-gold/30 shadow-2xl shadow-aura-navy/10 bg-aura-navy aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
                alt="Suite de recuperación 5 estrellas AURA Medical Travel"
                className="w-full h-full object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aura-navy via-aura-navy/25 to-transparent" />

              {/* Floating Top Status Pill */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-aura-navy/85 backdrop-blur-md border border-aura-cream/15 text-aura-cream text-[11px] font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-aura-gold" />
                  <span>RBAC · Datos Protegidos</span>
                </div>
                <AuraLogo variant="mark" tone="light" size="sm" />
              </div>

              {/* Bottom Stacked Value Cards */}
              <div className="absolute bottom-5 left-5 right-5 space-y-2.5">
                <div className="bg-aura-ivory/95 backdrop-blur-md border border-aura-border rounded-2xl p-3.5 flex items-start gap-3 shadow-md animate-aura-float">
                  <div className="w-9 h-9 rounded-xl bg-aura-jade/10 text-aura-jade flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-aura-navy">
                      {t('hero.card_triage_title')}
                    </p>
                    <p className="text-[11px] text-aura-slate leading-snug mt-0.5">
                      {t('hero.card_triage_desc')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-aura-navy/90 backdrop-blur-md border border-aura-cream/15 rounded-2xl p-3 text-aura-cream">
                    <Receipt className="w-4 h-4 text-aura-gold mb-1.5" />
                    <p className="text-xs font-semibold">{t('hero.card_billing_title')}</p>
                    <p className="text-[11px] text-aura-cream/75 leading-snug mt-0.5">
                      {t('hero.card_billing_desc')}
                    </p>
                  </div>

                  <div className="bg-aura-navy/90 backdrop-blur-md border border-aura-cream/15 rounded-2xl p-3 text-aura-cream">
                    <Activity className="w-4 h-4 text-aura-gold mb-1.5" />
                    <p className="text-xs font-semibold">{t('hero.card_monitoring_title')}</p>
                    <p className="text-[11px] text-aura-cream/75 leading-snug mt-0.5">
                      {t('hero.card_monitoring_desc')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
