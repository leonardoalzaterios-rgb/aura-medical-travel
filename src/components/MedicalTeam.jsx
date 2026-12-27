import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';

export const MedicalTeam = () => {
  const { t } = useTranslation();

  const doctors = [
    {
      name: t('medicalTeam.doc1.name'),
      spec: t('medicalTeam.doc1.spec'),
      meta: t('medicalTeam.doc1.meta'),
      image:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: t('medicalTeam.doc2.name'),
      spec: t('medicalTeam.doc2.spec'),
      meta: t('medicalTeam.doc2.meta'),
      image:
        'https://images.unsplash.com/photo-1594824436998-d50d7bf71e12?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: t('medicalTeam.doc3.name'),
      spec: t('medicalTeam.doc3.spec'),
      meta: t('medicalTeam.doc3.meta'),
      image:
        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <section
      id="medical-team"
      className="bg-aura-ivory py-24 px-4 sm:px-6 lg:px-8 border-t border-aura-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
            {t('medicalTeam.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-aura-navy tracking-tight">
            {t('medicalTeam.title')}
          </h2>
          <p className="mt-4 text-base text-aura-slate leading-relaxed">
            {t('medicalTeam.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="group bg-aura-cream border border-aura-border hover:border-aura-gold/70 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/4] overflow-hidden bg-aura-navy">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aura-navy/85 via-aura-navy/10 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aura-navy/85 backdrop-blur-sm border border-aura-gold/40">
                  <CheckCircle2 className="w-3.5 h-3.5 text-aura-gold" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-aura-cream">
                    {t('medicalTeam.certified')}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between bg-aura-ivory">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-aura-navy">
                    {doc.name}
                  </h3>
                  <p className="text-sm font-semibold text-aura-jade mt-1">
                    {doc.spec}
                  </p>
                </div>
                <p className="text-xs text-aura-slate mt-4 pt-3 border-t border-aura-border">
                  {doc.meta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MedicalTeam;
