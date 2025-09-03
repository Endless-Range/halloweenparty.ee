import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getTranslations } from '@/translations';

export type Language = 'ee' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const defaultValue: LanguageContextType = {
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key
};

const LanguageContext = createContext<LanguageContextType>(defaultValue);

// Get language from URL path
const getLanguageFromPath = (pathname: string): Language => {
  if (pathname.startsWith('/et')) return 'ee';
  if (pathname.startsWith('/en')) return 'en';
  return 'en'; // Default to English
};

// Detect browser language with English fallback (only used for initial redirect)
const detectBrowserLanguage = (): Language => {
  const browserLang = navigator.language.toLowerCase();
  const browserLangs = navigator.languages?.map(l => l.toLowerCase()) || [];
  
  // Check if Estonian is preferred
  if (browserLang.startsWith('et') || browserLangs.some(l => l.startsWith('et'))) {
    return 'ee';
  }
  
  // Default to English
  return 'en';
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isInitializing, setIsInitializing] = useState(location.pathname === '/');
  const [language, setLanguageState] = useState<Language>(() => {
    // Always initialize based on URL path to avoid flashing
    return getLanguageFromPath(location.pathname);
  });

  // Update language when URL changes
  useEffect(() => {
    const urlLanguage = getLanguageFromPath(location.pathname);
    if (urlLanguage !== language) {
      setLanguageState(urlLanguage);
    }
  }, [location.pathname, language]);

  // Handle initial redirect for root path
  useEffect(() => {
    if (location.pathname === '/' && isInitializing) {
      const isFirstVisit = !localStorage.getItem('monster-ball-language-visited');
      if (isFirstVisit) {
        localStorage.setItem('monster-ball-language-visited', 'true');
        const detectedLang = detectBrowserLanguage();
        setLanguageState(detectedLang); // Set language immediately
        navigate(detectedLang === 'ee' ? '/et' : '/en', { replace: true });
      } else {
        setLanguageState('en');
        navigate('/en', { replace: true });
      }
      setIsInitializing(false);
    }
  }, [location.pathname, navigate, isInitializing]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    // Navigate to the correct URL
    const currentPath = location.pathname;
    
    if (lang === 'ee') {
      // Navigate to /et path
      const newPath = currentPath.replace(/^\/en/, '/et');
      navigate(newPath, { replace: true });
    } else if (lang === 'en') {
      // Navigate to /en path
      const newPath = currentPath.replace(/^\/et/, '/en');
      navigate(newPath, { replace: true });
    }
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

  // Don't render children while initializing to prevent flash
  if (isInitializing) {
    return null;
  }
  
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  return context;
};