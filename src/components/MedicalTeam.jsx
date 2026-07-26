import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle } from 'lucide-react';

export const MedicalTeam = () => {
  const { t } = useTranslation();

  const doctors = [
    {
      name: t('medicalTeam.doc1.name'),
      spec: t('medicalTeam.doc1.spec'),
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop',
    },
    {
      name: t('medicalTeam.doc2.name'),
      spec: t('medicalTeam.doc2.spec'),
      image: 'https://images.unsplash.com/photo-1594824436998-d50d7bf71e12?q=80&w=2070&auto=format&fit=crop',
    },
    {
      name: t('medicalTeam.doc3.name'),
      spec: t('medicalTeam.doc3.spec'),
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2064&auto=format&fit=crop',
    },
  ];

  return (
    <section id="medical-team" className="bg-zinc-950 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            {t('medicalTeam.title')}
          </h2>
          <div className="mt-4 w-16 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="group bg-zinc-900/40 border border-white/5 hover:border-emerald-500/30 transition-all duration-300 rounded-2xl overflow-hidden aspect-[3/4] relative"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm mb-4">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
                    {t('medicalTeam.certified')}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-1">{doc.name}</h3>
                <p className="text-emerald-400 font-medium text-sm">{doc.spec}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MedicalTeam;
