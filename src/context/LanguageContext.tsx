import React, { createContext, useContext, useState, useEffect } from 'react';
import { UI_STRINGS, UIKey } from '../data/translations';

export type Language = 'en' | 'ur';

interface LanguageContextValue {
  lang: Language;
  isUrdu: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: UIKey) => string;
}

const LANG_STORAGE_KEY = 'momin_school_lang_v1';

function detectInitialLang(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang')?.toLowerCase();
    if (paramLang === 'ur' || paramLang === 'urdu') return 'ur';
    if (paramLang === 'en' || paramLang === 'english') return 'en';

    const hash = window.location.hash.toLowerCase();
    if (hash === '#ur' || hash === '#urdu') return 'ur';

    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ur' ? 'ur' : 'en';
  } catch {
    return 'en';
  }
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ur'
        ? 'مومن اسکول سسٹم «طریقۂ تدریس»'
        : 'Momin School System "Teaching Methodology"';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      const url = new URL(window.location.href);
      if (lang === 'ur') {
        url.searchParams.set('lang', 'ur');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore storage/history errors
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ur' : 'en'));
  const t = (key: UIKey): string => UI_STRINGS[key]?.[lang] || UI_STRINGS[key]?.en || key;

  return (
    <LanguageContext.Provider value={{ lang, isUrdu: lang === 'ur', setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
