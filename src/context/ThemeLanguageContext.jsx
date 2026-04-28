import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from '../locales/translations';

const ThemeLanguageContext = createContext();

export const ThemeLanguageProvider = ({ children }) => {
  // Theme State
  const [isLight, setIsLight] = useState(false);

  // Language State
  const [lang, setLang] = useState('uz'); // default to uz

  // Toggle Theme
  const toggleTheme = () => {
    setIsLight(!isLight);
  };

  // Change Language
  const changeLang = (newLang) => {
    setLang(newLang);
  };

  // Effect to apply theme class
  useEffect(() => {
    if (isLight) {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }, [isLight]);

  // Translation Function
  const t = (section, key) => {
    try {
      return translations[lang][section][key] || key;
    } catch {
      return key;
    }
  };

  return (
    <ThemeLanguageContext.Provider value={{ isLight, toggleTheme, lang, changeLang, t }}>
      {children}
    </ThemeLanguageContext.Provider>
  );
};

export const useAppGlobal = () => useContext(ThemeLanguageContext);
