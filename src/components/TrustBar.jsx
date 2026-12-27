import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Award, Stethoscope, Lock } from 'lucide-react';

export const TrustBar = () => {
  const { t } = useTranslation();

  const items = [
    { icon: ShieldCheck, label: t('trustbar.jci') },
    { icon: Award, label: t('trustbar.iso') },
    { icon: Stethoscope, label: t('trustbar.surgeons') },
    { icon: Lock, label: t('trustbar.premium') },
  ];

  return (
    <div className="w-full bg-aura-navy border-y border-aura-gold/25 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-center sm:justify-start gap-3 text-aura-cream/90"
              >
                <div className="w-8 h-8 rounded-lg bg-aura-cream/10 border border-aura-gold/30 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-aura-gold" />
                </div>
                <span className="text-xs font-medium tracking-wide leading-snug">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
