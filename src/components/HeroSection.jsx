import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export const HeroSection = () => {
  const { t } = useTranslation();

  const whatsappUrl =
    'https://wa.me/573000000000?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20Aura%20Medical%20Travel';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black px-4">
      {/* Imagen de Fondo de Alta Calidad */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
          alt="Aura Medical Tourism Suite"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay Oscuro Neutro (Legibilidad 100%) */}
        <div className="absolute inset-0 bg-black/80 bg-gradient-to-b from-black/90 via-black/80 to-black z-10" />
      </div>

      {/* Contenido Principal */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 max-w-4xl mx-auto flex flex-col items-center justify-center text-center pt-20"
      >
        {/* Insignia VIP */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-[0.2em]">
            ✦ VIP Medical Concierge
          </span>
        </motion.div>

        {/* Título Masivo */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-extrabold text-white text-center leading-tight tracking-tight"
        >
          {t('hero_title')}
        </motion.h1>

        {/* Subtítulo Legible */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-zinc-400 max-w-2xl text-center mt-6 leading-relaxed font-light"
        >
          {t('hero_subtitle')}
        </motion.p>

        {/* Call to Action WhatsApp Sólido */}
        <motion.div variants={itemVariants}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all duration-300 transform hover:scale-105 focus:outline-none"
          >
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.14 4.162 4.163-1.093z" />
            </svg>
            <span>{t('hero_cta')}</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
