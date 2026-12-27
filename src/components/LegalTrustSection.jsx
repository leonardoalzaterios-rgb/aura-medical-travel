import React from 'react';
import { useTranslation } from 'react-i18next';
import { Scale, Receipt, ShieldCheck } from 'lucide-react';
import AuraLogo from './AuraLogo';

export const LegalTrustSection = () => {
  const { t } = useTranslation();

  const pillars = [
    {
      icon: Scale,
      title: t('legalTrust.pillar1_title'),
      desc: t('legalTrust.pillar1_desc'),
    },
    {
      icon: Receipt,
      title: t('legalTrust.pillar2_title'),
      desc: t('legalTrust.pillar2_desc'),
    },
    {
      icon: ShieldCheck,
      title: t('legalTrust.pillar3_title'),
      desc: t('legalTrust.pillar3_desc'),
    },
  ];

  return (
    <section
      id="legal-trust"
      className="relative bg-aura-navy text-aura-cream py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle Light Isotype Watermark */}
      <div className="absolute -left-20 -bottom-20 opacity-[0.04] pointer-events-none select-none">
        <AuraLogo variant="mark" tone="light" size="xl" className="scale-[4]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
              {t('legalTrust.eyebrow')}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-aura-cream tracking-tight leading-tight">
              {t('legalTrust.title')}
            </h2>
            <p className="mt-4 text-base text-aura-cream/75 leading-relaxed">
              {t('legalTrust.subtitle')}
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2 rounded-full bg-aura-cream/5 border border-aura-gold/30 text-aura-gold text-xs font-semibold tracking-wider uppercase">
            {t('legalTrust.badge')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-aura-navy-soft/80 border border-aura-cream/10 hover:border-aura-gold/40 rounded-2xl p-8 transition-colors duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-aura-gold/15 border border-aura-gold/30 text-aura-gold flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-aura-cream mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-aura-cream/80 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LegalTrustSection;
