'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { translations } from '@/utils/content';

const LanguageContext = createContext();

export function LanguageProvider({ children, initialLocale = 'en' }) {
  const pathname = usePathname();
  const router = useRouter();

  // Content is bundled at build time (see src/utils/content.js), so it is always
  // available synchronously - no fetch, no loading flash, no raw translation keys
  // ever rendered before hydration.
  const [isTranslationsLoaded] = useState(true);
  const [currentLocale, setCurrentLocale] = useState(initialLocale);

  // Determine and set locale on mount and pathname change
  useEffect(() => {
    const determineLocale = () => {
      if (pathname?.startsWith('/de')) return 'de';

      if (typeof window !== 'undefined') {
        const savedLocale = sessionStorage.getItem('site-locale');
        if (savedLocale && ['en', 'de'].includes(savedLocale)) {
          return savedLocale;
        }
      }

      return 'de'; // default fallback
    };

    const locale = determineLocale();
    setCurrentLocale(locale);
    sessionStorage.setItem('site-locale', locale);
  }, [pathname]);

  const switchLanguage = (newLocale) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('site-locale', newLocale);
      setCurrentLocale(newLocale);

      const currentPath = window.location.pathname;
      let newPath;

      if (currentPath.startsWith('/de')) {
        newPath = newLocale === 'en' ? currentPath.replace('/de', '') || '/' : currentPath;
      } else {
        newPath = newLocale === 'de' ? '/de' + (currentPath === '/' ? '' : currentPath) : currentPath;
      }

      if (router) {
        router.push(newPath);
      } else {
        window.location.href = newPath;
      }
    }
  };

  const t = (key) => {
    if (!isTranslationsLoaded) return key;

    const keys = key.split('.');
    let value = translations[currentLocale];

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }

    return value || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        locale: currentLocale,
        switchLanguage,
        t,
        isLoaded: isTranslationsLoaded
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// Hooks

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function useTranslations(namespace = '') {
  const { t, isLoaded } = useLanguage();
  return (key) => {
    if (!isLoaded) return key;
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return t(fullKey);
  };
}

export function useLocale() {
  const { locale } = useLanguage();
  return locale;
}

export function useTranslation(namespace = '') {
  const { t, isLoaded, locale, switchLanguage } = useLanguage();
  const translationFunction = (key) => {
    if (!isLoaded) return key;
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return t(fullKey);
  };

  return {
    t: translationFunction,
    i18n: {
      language: locale,
      changeLanguage: switchLanguage
    },
    ready: isLoaded
  };
}
