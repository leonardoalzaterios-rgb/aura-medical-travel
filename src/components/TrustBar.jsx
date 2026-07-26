import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Award, Star, HeartHandshake } from 'lucide-react';

export const TrustBar = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-zinc-950 border-y border-white/5 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center sm:justify-between items-center gap-8 md:gap-12">
          
          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span className="text-zinc-400 font-medium text-xs sm:text-sm tracking-wider uppercase">
              {t('trustbar.jci')}
            </span>
          </div>

          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300">
            <Award className="w-5 h-5 text-emerald-500" />
            <span className="text-zinc-400 font-medium text-xs sm:text-sm tracking-wider uppercase">
              {t('trustbar.iso')}
            </span>
          </div>

          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300">
            <Star className="w-5 h-5 text-emerald-500" />
            <span className="text-zinc-400 font-medium text-xs sm:text-sm tracking-wider uppercase">
              {t('trustbar.surgeons')}
            </span>
          </div>

          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300">
            <HeartHandshake className="w-5 h-5 text-emerald-500" />
            <span className="text-zinc-400 font-medium text-xs sm:text-sm tracking-wider uppercase">
              {t('trustbar.premium')}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TrustBar;
