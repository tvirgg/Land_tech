import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './translations/en.json';
import ruTranslations from './translations/ru.json';
import esTranslations from './translations/es.json';
import deTranslations from './translations/de.json';

// Function to detect browser language and check if it's supported
const getBrowserLanguage = () => {
  // Get browser language (returns language code like 'en-US', 'ru', etc.)
  const browserLang = navigator.language || navigator.userLanguage;
  
  // Extract the primary language code (e.g., 'en' from 'en-US')
  const primaryLang = browserLang.split('-')[0];
  
  // List of supported languages
  const supportedLanguages = ['en', 'ru', 'es', 'de'];
  
  // Check if the browser's language is supported
  if (supportedLanguages.includes(primaryLang)) {
    return primaryLang;
  }
  
  // If not supported, return English as fallback
  return 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations
      },
      ru: {
        translation: ruTranslations
      },
      es: {
        translation: esTranslations
      },
      de: {
        translation: deTranslations
      }
    },
    lng: getBrowserLanguage(), // Use browser language if supported, otherwise English
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
