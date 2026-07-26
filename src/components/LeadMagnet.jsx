import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, CheckCircle2 } from 'lucide-react';

export const LeadMagnet = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    // Aquí puedes conectar el evento onSubmit a tu backend (Supabase / n8n / Webhook)
    console.log('Lead VIP capturado:', email);
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section className="bg-zinc-950 border-y border-white/5 relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      {/* Glow decorativo de fondo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Título */}
        <h2 className="text-3xl sm:text-4xl text-white font-bold tracking-tight">
          {t('leadmagnet.title')}
        </h2>

        {/* Subtítulo */}
        <p className="text-zinc-400 mt-4 text-center max-w-2xl mx-auto font-light text-base sm:text-lg">
          {t('leadmagnet.subtitle')}
        </p>

        {/* Formulario de Captura de Leads */}
        {isSubmitted ? (
          <div className="mt-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 max-w-md mx-auto flex items-center justify-center gap-3 text-emerald-400 font-medium text-sm animate-in fade-in duration-300">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{t('leadmagnet.success')}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('leadmagnet.placeholder')}
              className="bg-zinc-900 border border-white/10 text-white px-6 py-4 rounded-full sm:rounded-r-none sm:rounded-l-full focus:outline-none focus:border-emerald-500 w-full text-sm placeholder:text-zinc-500 transition-colors"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full sm:rounded-l-none sm:rounded-r-full font-bold transition-colors whitespace-nowrap w-full sm:w-auto mt-3 sm:mt-0 flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-600/20"
            >
              <Download className="w-4 h-4" />
              <span>{t('leadmagnet.button')}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default LeadMagnet;
