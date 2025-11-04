import { en } from '../translations/en';
import { ee } from '../translations/ee';

export const languages = {
  en: 'English',
  et: 'Eesti',
};

export const defaultLang = 'en';

export const translations = {
  en,
  et: ee, // Map 'et' to 'ee' for consistency
};

export type Language = keyof typeof translations;

export function getLangFromUrl(url: URL): Language {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as Language;
  return defaultLang;
}

export function useTranslations(lang: Language) {
  return function t(key: string): string {
    // The translations use flat keys with dots (e.g., "meta.title")
    // So we access directly by the full key
    const value = translations[lang][key];

    if (value === undefined || value === null) {
      console.warn(`Translation missing for key: ${key} in language: ${lang}`);
      return key;
    }

    if (typeof value !== 'string') {
      console.warn(`Translation key ${key} does not resolve to a string in language: ${lang}, got:`, typeof value);
      return key;
    }

    return value;
  };
}

export function getLocalizedPath(lang: Language, path: string = ''): string {
  // Don't add trailing slash for root paths
  const basePath = `/${lang}`;
  return path ? `${basePath}${path}` : basePath;
}
