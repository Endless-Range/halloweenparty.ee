import { en } from './en';
import { ee } from './ee';
import { Language } from '@/contexts/LanguageContext';

export const translations = {
  en,
  ee
};

export const getTranslations = (language: Language) => translations[language];