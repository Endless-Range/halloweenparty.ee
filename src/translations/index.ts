import enTranslations from './en.json';
import eeTranslations from './ee.json';
import { Language } from '@/contexts/LanguageContext';

export const translations = {
  en: enTranslations,
  ee: eeTranslations
};

export const getTranslations = (language: Language) => translations[language];