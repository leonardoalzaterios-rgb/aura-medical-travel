import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plane, Building2, Stethoscope, HeartPulse } from 'lucide-react';

export const HowItWorks = () => {
  const { t } = useTranslation();

  const steps = [
    {
      icon: Plane,
      title: t('howitworks.step1.title'),
      desc: t('howitworks.step1.desc'),
    },
    {
      icon: Building2,
      title: t('howitworks.step2.title'),
      desc: t('howitworks.step2.desc'),
    },
    {
      icon: Stethoscope,
      title: t('howitworks.step3.title'),
      desc: t('howitworks.step3.desc'),
    },
    {
      icon: HeartPulse,
      title: t('howitworks.step4.title'),
      desc: t('howitworks.step4.desc'),
    },
  ];

  return (
    <section id="how-it-works" className="bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            {t('howitworks.title')}
          </h2>
          <div className="mt-4 w-16 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group bg-zinc-900/40 border border-white/5 hover:border-emerald-500/30 transition-all duration-300 rounded-2xl p-8 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400 font-light text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
