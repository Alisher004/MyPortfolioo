// Languages (D-026). Every page lives under /<locale>/…; src/proxy.ts sends unprefixed URLs to the
// visitor's language (saved choice → browser language → default). To change the default, edit
// `defaultLocale` only.

export const locales = ['en', 'ru', 'ky'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = { en: 'EN', ru: 'RU', ky: 'KY' };
export const localeNames: Record<Locale, string> = { en: 'English', ru: 'Русский', ky: 'Кыргызча' };
export const ogLocales: Record<Locale, string> = { en: 'en_US', ru: 'ru_RU', ky: 'ky_KG' };

// Cookie that remembers the chosen language (set by src/proxy.ts).
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

// A value written once per language, side by side in the content files.
export type Localized<T> = Record<Locale, T>;

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

// "/projects" -> "/ru/projects"; "/" -> "/ru"; "/#about" -> "/ru#about".
export function href(locale: Locale, path: string): string {
  if (path === '/' || path === '') return `/${locale}`;
  if (path.startsWith('/#')) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}
