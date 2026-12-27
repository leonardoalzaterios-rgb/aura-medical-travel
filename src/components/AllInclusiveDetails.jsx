import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plane, Car, Building2, Stethoscope, Utensils } from 'lucide-react';

export const AllInclusiveDetails = () => {
  const { t } = useTranslation();

  const cards = [
    {
      icon: Plane,
      title: t('allinclusive.p1_title'),
      desc: t('allinclusive.p1_desc'),
      span: 'lg:col-span-4',
    },
    {
      icon: Car,
      title: t('allinclusive.p2_title'),
      desc: t('allinclusive.p2_desc'),
      span: 'lg:col-span-2',
    },
    {
      icon: Building2,
      title: t('allinclusive.p3_title'),
      desc: t('allinclusive.p3_desc'),
      span: 'lg:col-span-2',
    },
    {
      icon: Stethoscope,
      title: t('allinclusive.p4_title'),
      desc: t('allinclusive.p4_desc'),
      span: 'lg:col-span-2',
    },
    {
      icon: Utensils,
      title: t('allinclusive.p5_title'),
      desc: t('allinclusive.p5_desc'),
      span: 'lg:col-span-2',
    },
  ];

  return (
    <section className="bg-aura-ivory py-24 px-4 sm:px-6 lg:px-8 border-t border-aura-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
            {t('allinclusive.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-aura-navy tracking-tight">
            {t('allinclusive.title')}
          </h2>
          <p className="mt-4 text-base text-aura-slate leading-relaxed">
            {t('allinclusive.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`${card.span} bg-aura-cream/70 border border-aura-border hover:border-aura-gold/70 rounded-2xl p-8 transition-all duration-300 hover:shadow-md flex flex-col justify-between group`}
              >
                <div className="w-12 h-12 rounded-xl bg-aura-ivory border border-aura-border text-aura-jade flex items-center justify-center mb-6 group-hover:bg-aura-jade group-hover:text-aura-ivory transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-aura-navy mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-aura-slate leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AllInclusiveDetails;
