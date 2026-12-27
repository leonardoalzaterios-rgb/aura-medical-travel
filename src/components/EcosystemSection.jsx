import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Stethoscope,
  Plane,
  Car,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export const EcosystemSection = ({ onOpenLogin }) => {
  const { t } = useTranslation();
  const [activeActor, setActiveActor] = useState('patients');

  const actors = [
    { id: 'patients', icon: Compass, routeLabel: '/paciente' },
    { id: 'surgeons', icon: Stethoscope, routeLabel: '/medico' },
    { id: 'agencies', icon: Plane, routeLabel: '/agencia' },
    { id: 'drivers', icon: Car, routeLabel: '/chofer' },
  ];

  const current = actors.find((a) => a.id === activeActor) || actors[0];
  const CurrentIcon = current.icon;
  const bullets = t(`ecosystem.actors.${activeActor}.bullets`, { returnObjects: true }) || [];

  return (
    <section
      id="ecosystem"
      className="bg-aura-cream py-24 px-4 sm:px-6 lg:px-8 border-t border-aura-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
            {t('ecosystem.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-aura-navy tracking-tight">
            {t('ecosystem.title')}
          </h2>
          <p className="mt-4 text-base text-aura-slate leading-relaxed">
            {t('ecosystem.subtitle')}
          </p>
        </div>

        {/* Interactive Role Tabs */}
        <div
          role="tablist"
          aria-label="Actores del ecosistema AURA"
          className="flex flex-wrap justify-center gap-2.5 mb-10"
        >
          {actors.map((actor) => {
            const Icon = actor.icon;
            const isActive = activeActor === actor.id;
            return (
              <button
                key={actor.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveActor(actor.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-aura-navy text-aura-cream border-aura-navy shadow-md'
                    : 'bg-aura-ivory text-aura-ink border-aura-border hover:border-aura-gold'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-aura-gold' : 'text-aura-jade'}`} />
                <span>{t(`ecosystem.actors.${actor.id}.label`)}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Actor Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeActor}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="bg-aura-ivory border border-aura-border rounded-3xl p-8 sm:p-10 lg:p-12 shadow-lg shadow-aura-navy/5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aura-jade/10 text-aura-jade text-xs font-semibold mb-4">
                  <CurrentIcon className="w-3.5 h-3.5" />
                  <span>{t(`ecosystem.actors.${activeActor}.label`)}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-aura-navy leading-snug">
                  {t(`ecosystem.actors.${activeActor}.headline`)}
                </h3>

                <p className="mt-4 text-base text-aura-slate leading-relaxed">
                  {t(`ecosystem.actors.${activeActor}.desc`)}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenLogin && onOpenLogin()}
                    className="inline-flex items-center gap-2 bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    <span>{t('ecosystem.cta_portal')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-aura-cream border border-aura-border rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-aura-border">
                  <span className="text-xs font-bold uppercase tracking-widest text-aura-navy">
                    Portal RBAC
                  </span>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-aura-ivory border border-aura-border text-aura-jade font-semibold">
                    {current.routeLabel}
                  </span>
                </div>

                <ul className="space-y-4">
                  {Array.isArray(bullets) &&
                    bullets.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-aura-jade shrink-0 mt-0.5" />
                        <span className="text-sm text-aura-ink leading-relaxed">{item}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EcosystemSection;
