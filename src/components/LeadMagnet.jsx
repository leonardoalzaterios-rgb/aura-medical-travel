import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, CheckCircle2 } from 'lucide-react';

export const LeadMagnet = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    console.log('Lead informativo registrado:', email.trim());
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section className="bg-aura-cream border-t border-aura-border py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-aura-ivory border border-aura-border rounded-3xl p-8 sm:p-12 text-center shadow-sm">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
          {t('leadmagnet.eyebrow')}
        </span>

        <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-aura-navy tracking-tight">
          {t('leadmagnet.title')}
        </h2>

        <p className="mt-3 text-sm sm:text-base text-aura-slate max-w-2xl mx-auto leading-relaxed">
          {t('leadmagnet.subtitle')}
        </p>

        {isSubmitted ? (
          <div className="mt-8 p-4 rounded-2xl bg-aura-jade/10 border border-aura-jade/30 max-w-md mx-auto flex items-center justify-center gap-3 text-aura-jade font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{t('leadmagnet.success')}</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('leadmagnet.placeholder')}
              className="w-full flex-1 bg-aura-cream border border-aura-border text-aura-ink px-5 py-3.5 rounded-full focus:outline-none focus:border-aura-jade text-sm placeholder:text-aura-slate/70 transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-aura-navy hover:bg-aura-navy-soft text-aura-cream px-7 py-3.5 rounded-full font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-4 h-4 text-aura-gold" />
              <span>{t('leadmagnet.button')}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default LeadMagnet;
