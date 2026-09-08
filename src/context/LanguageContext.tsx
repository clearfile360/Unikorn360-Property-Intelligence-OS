import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, LandingTranslationSchema, landingTranslations } from '../i18n/landingTranslations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: LandingTranslationSchema;
}

const LANGUAGE_STORAGE_KEY = 'gis360_language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'ta' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      console.warn('Could not read saved language preference:', e);
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (e) {
      console.warn('Could not save language preference:', e);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  useEffect(() => {
    // Update HTML lang attribute for accessibility and screen readers
    document.documentElement.lang = language;
    if (language === 'ta') {
      document.documentElement.classList.add('lang-ta');
    } else {
      document.documentElement.classList.remove('lang-ta');
    }
  }, [language]);

  const t = landingTranslations[language] || landingTranslations.en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
