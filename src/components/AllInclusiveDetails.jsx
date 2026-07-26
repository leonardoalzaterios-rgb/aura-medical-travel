import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plane, Car, Building2, Stethoscope, Utensils } from 'lucide-react';

export const AllInclusiveDetails = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-black py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-center text-white mb-4 tracking-tight">
            {t('allinclusive.title')}
          </h2>
          <p className="text-zinc-400 text-center mb-16 max-w-2xl mx-auto font-light text-base sm:text-lg">
            {t('allinclusive.subtitle')}
          </p>
        </div>

        {/* Layout Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          
          {/* Pilar 1: Tiquetes Aéreos (Bento Ancho - 4 columnas en LG) */}
          <div className="lg:col-span-4 bg-zinc-950 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors duration-300 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Plane className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {t('allinclusive.p1_title')}
              </h3>
              <p className="text-zinc-400 font-light leading-relaxed text-sm sm:text-base">
                {t('allinclusive.p1_desc')}
              </p>
            </div>
          </div>

          {/* Pilar 2: Transporte Privado (Bento - 2 columnas en LG) */}
          <div className="lg:col-span-2 bg-zinc-950 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors duration-300 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Car className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t('allinclusive.p2_title')}
              </h3>
              <p className="text-zinc-400 font-light leading-relaxed text-sm">
                {t('allinclusive.p2_desc')}
              </p>
            </div>
          </div>

          {/* Pilar 3: Hospedaje 5 Estrellas (2 columnas en LG) */}
          <div className="lg:col-span-2 bg-zinc-950 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors duration-300 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Building2 className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t('allinclusive.p3_title')}
              </h3>
              <p className="text-zinc-400 font-light leading-relaxed text-sm">
                {t('allinclusive.p3_desc')}
              </p>
            </div>
          </div>

          {/* Pilar 4: Enfermería Privada 24/7 (2 columnas en LG) */}
          <div className="lg:col-span-2 bg-zinc-950 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors duration-300 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Stethoscope className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t('allinclusive.p4_title')}
              </h3>
              <p className="text-zinc-400 font-light leading-relaxed text-sm">
                {t('allinclusive.p4_desc')}
              </p>
            </div>
          </div>

          {/* Pilar 5: Alimentación Especializada (2 columnas en LG) */}
          <div className="lg:col-span-2 bg-zinc-950 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors duration-300 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Utensils className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t('allinclusive.p5_title')}
              </h3>
              <p className="text-zinc-400 font-light leading-relaxed text-sm">
                {t('allinclusive.p5_desc')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AllInclusiveDetails;
