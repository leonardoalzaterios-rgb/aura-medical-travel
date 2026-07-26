import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star } from 'lucide-react';

export const Testimonials = () => {
  const { t } = useTranslation();

  const reviews = [
    {
      text: t('testimonials.test1.text'),
      country: t('testimonials.test1.country'),
      author: t('testimonials.test1.author'),
    },
    {
      text: t('testimonials.test2.text'),
      country: t('testimonials.test2.country'),
      author: t('testimonials.test2.author'),
    },
    {
      text: t('testimonials.test3.text'),
      country: t('testimonials.test3.country'),
      author: t('testimonials.test3.author'),
    },
  ];

  return (
    <section id="testimonials" className="bg-black py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            {t('testimonials.title')}
          </h2>
          <div className="mt-4 w-16 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/40 border border-white/5 hover:border-emerald-500/30 transition-all duration-300 rounded-2xl p-8 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                <p className="text-zinc-300 italic text-base leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>
              
              <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                <span className="text-white font-bold">{review.author}</span>
                <span className="text-zinc-400 text-sm">{review.country}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
