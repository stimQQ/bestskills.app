export const LOCALES = ['en', 'zh', 'ja', 'ko'] as const;
export const NON_DEFAULT_LOCALES = ['zh', 'ja', 'ko'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
  ja: 'ja',
  ko: 'ko',
};

export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
};

export const HREFLANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  ja: 'ja',
  ko: 'ko',
};

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Build a localized internal path.
 * English stays at root ("/", "/skill/foo"), while other locales use "/zh/...", "/ja/...", "/ko/...".
 */
export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return normalized;
  if (normalized === '/') return `/${locale}`;
  if (normalized.startsWith('/#')) return `/${locale}${normalized}`;
  return `/${locale}${normalized}`;
}

/** Extract current locale and locale-free path from a browser pathname. */
export function stripLocalePrefix(pathname: string): { locale: Locale; path: string } {
  for (const loc of NON_DEFAULT_LOCALES) {
    if (pathname === `/${loc}` || pathname === `/${loc}/`) {
      return { locale: loc, path: '/' };
    }
    if (pathname.startsWith(`/${loc}/`)) {
      return { locale: loc, path: pathname.slice(loc.length + 1) };
    }
  }
  return { locale: DEFAULT_LOCALE, path: pathname || '/' };
}

export function formatLocaleDate(iso: string, locale: Locale): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const intlLocale = HTML_LANG[locale];
  return date.toLocaleDateString(intlLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
