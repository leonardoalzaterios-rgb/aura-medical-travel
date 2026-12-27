import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const { t } = useTranslation();

  const reviews = [
    {
      text: t('testimonials.test1.text'),
      country: t('testimonials.test1.country'),
      author: t('testimonials.test1.author'),
      procedure: t('testimonials.test1.procedure'),
    },
    {
      text: t('testimonials.test2.text'),
      country: t('testimonials.test2.country'),
      author: t('testimonials.test2.author'),
      procedure: t('testimonials.test2.procedure'),
    },
    {
      text: t('testimonials.test3.text'),
      country: t('testimonials.test3.country'),
      author: t('testimonials.test3.author'),
      procedure: t('testimonials.test3.procedure'),
    },
  ];

  return (
    <section
      id="testimonials"
      className="bg-aura-cream py-24 px-4 sm:px-6 lg:px-8 border-t border-aura-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-aura-gold">
            {t('testimonials.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-aura-navy tracking-tight">
            {t('testimonials.title')}
          </h2>
          <p className="mt-4 text-base text-aura-slate leading-relaxed">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-aura-ivory border border-aura-border hover:border-aura-gold/70 transition-all duration-300 rounded-2xl p-8 shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-aura-gold text-aura-gold"
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-aura-gold/40" />
                </div>

                <p className="text-aura-ink text-sm sm:text-base leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>

              <div className="border-t border-aura-border pt-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-aura-navy font-bold text-sm">{review.author}</p>
                  <p className="text-aura-slate text-xs">{review.country}</p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-aura-cream border border-aura-border text-aura-jade">
                  {review.procedure}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
