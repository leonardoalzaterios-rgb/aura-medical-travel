import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageSquareHeart, Stethoscope, Plane, HeartPulse } from 'lucide-react';

export const HowItWorks = () => {
  const { t } = useTranslation();

  const steps = [
    {
      icon: MessageSquareHeart,
      badge: t('howitworks.step1.badge'),
      title: t('howitworks.step1.title'),
      desc: t('howitworks.step1.desc'),
    },
    {
      icon: Stethoscope,
      badge: t('howitworks.step2.badge'),
      title: t('howitworks.step2.title'),
      desc: t('howitworks.step2.desc'),
    },
    {
      icon: Plane,
      badge: t('howitworks.step3.badge'),
      title: t('howitworks.step3.title'),
      desc: t('howitworks.step3.desc'),
    },
    {
      icon: HeartPulse,
      badge: t('howitworks.step4.badge'),
      title: t('howitworks.step4.title'),
      desc: t('howitworks.step4.desc'),
    },
  ];

  return (
    <section id="how-it-works" className="bg-aura-cream py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
            {t('howitworks.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-aura-navy tracking-tight">
            {t('howitworks.title')}
          </h2>
          <p className="mt-4 text-base text-aura-slate leading-relaxed">
            {t('howitworks.subtitle')}
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Subtle connecting hairline on large screens */}
          <div className="hidden lg:block absolute top-14 left-12 right-12 h-px bg-aura-gold/30 pointer-events-none" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative group bg-aura-ivory border border-aura-border hover:border-aura-gold/70 rounded-2xl p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-aura-navy text-aura-cream flex items-center justify-center group-hover:bg-aura-jade transition-colors duration-300 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-aura-gold px-2.5 py-1 rounded-full bg-aura-cream border border-aura-border">
                    {step.badge}
                  </span>
                </div>

                <h3 className="font-sans text-lg font-bold text-aura-navy mb-2.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-aura-slate leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
