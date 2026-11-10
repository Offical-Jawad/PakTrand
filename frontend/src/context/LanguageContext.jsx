import React, { createContext, useContext, useState, useEffect } from 'react';
import { en } from '../i18n/en';
import { ur } from '../i18n/ur';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('paktrend_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const isRTL = lang === 'ur';

  useEffect(() => {
    try {
      localStorage.setItem('paktrend_lang', lang);
    } catch (e) {
      console.warn('Could not save language to localStorage', e);
    }
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang, isRTL]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const t = (key) => {
    const dict = lang === 'ur' ? ur : en;
    return dict[key] || en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{
      lang,
      language: lang,
      setLang,
      setLanguage: setLang,
      isRTL,
      toggleLanguage,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
