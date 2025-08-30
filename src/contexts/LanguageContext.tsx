import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTranslations } from '@/translations';

export type Language = 'ee' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const defaultValue: LanguageContextType = {
  language: 'ee',
  setLanguage: () => {},
  t: (key: string) => key
};

const LanguageContext = createContext<LanguageContextType>(defaultValue);

// Detect browser language with Estonian fallback
const detectBrowserLanguage = (): Language => {
  const savedLang = localStorage.getItem('monster-ball-language') as Language;
  if (savedLang) return savedLang;
  
  const browserLang = navigator.language.toLowerCase();
  const browserLangs = navigator.languages?.map(l => l.toLowerCase()) || [];
  
  // Check if Estonian is preferred
  if (browserLang.startsWith('et') || browserLangs.some(l => l.startsWith('et'))) {
    return 'ee';
  }
  
  // Default to Estonian as requested
  return 'ee';
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  console.log('LanguageProvider: Initializing provider');
  const [language, setLanguageState] = useState<Language>(() => detectBrowserLanguage());

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('monster-ball-language', lang);
  };

  const t = (key: string): string => {
    const translations = getTranslations(language);
    return translations[key] || key;
  };

  const value = {
    language,
    setLanguage,
    t
  };

  console.log('LanguageProvider: Rendering provider with value:', value);
  
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  console.log('useLanguage: Hook called');
  const context = useContext(LanguageContext);
  console.log('useLanguage: Context value:', context);
  return context;
};