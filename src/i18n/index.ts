import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import esTranslation from './locales/es.json';
import enTranslation from './locales/en.json';
import ptTranslation from './locales/pt.json';

export const defaultNS = 'translation';

export const resources = {
  es: {
    translation: esTranslation,
  },
  en: {
    translation: enTranslation,
  },
  pt: {
    translation: ptTranslation,
  },
} as const;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es', // Idioma por defecto orientado al mercado objetivo
    fallbackLng: 'en',
    defaultNS,
    interpolation: {
      escapeValue: false, // React ya previene XSS
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
