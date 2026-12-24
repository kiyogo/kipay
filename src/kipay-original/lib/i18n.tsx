import React, { createContext, useContext, useState } from 'react';

export type Locale = 'vi' | 'en';

interface I18nContextValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (vi: string, en: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'vi',
  setLang: () => {},
  t: (vi) => vi,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>(() => {
    const saved = localStorage.getItem('kiyopay_locale');
    return saved === 'en' ? 'en' : 'vi';
  });

  const setLang = (next: Locale) => {
    localStorage.setItem('kiyopay_locale', next);
    setLangState(next);
  };

  const t = (vi: string, en: string) => (lang === 'vi' ? vi : en);

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
