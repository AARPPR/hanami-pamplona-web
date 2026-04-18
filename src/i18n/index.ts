import es from './es.json';
import en from './en.json';
import eu from './eu.json';
import ja from './ja.json';

export type Lang = 'es' | 'en' | 'eu' | 'ja';

export const LOCALES: Lang[] = ['es', 'en', 'eu', 'ja'];
export const DEFAULT_LOCALE: Lang = 'es';

const translations = { es, en, eu, ja } as const;
type Translations = typeof es;
type TranslationKey = keyof Translations;

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return (translations[lang] as Translations)[key] ?? (translations[es] as Translations)[key] ?? key;
  };
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang && LOCALES.includes(lang as Lang)) return lang as Lang;
  return DEFAULT_LOCALE;
}

export function getAlternateUrls(currentPath: string, currentLang: Lang) {
  return LOCALES.map((lang) => {
    const path = currentPath.replace(`/${currentLang}/`, `/${lang}/`);
    return { lang, path };
  });
}

export const hreflangMap: Record<Lang, string> = {
  es: 'es-ES',
  en: 'en-US',
  eu: 'eu',
  ja: 'ja-JP',
};
