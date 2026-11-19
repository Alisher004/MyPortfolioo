// Site configuration (Job-ready V1). `url` is the public origin once hosting is decided, e.g.
// "https://example.vercel.app". While it is unset, canonical URLs, hreflang alternates and sitemap
// entries are omitted rather than guessed.
import type { Metadata } from 'next';
import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export type SiteConfig = {
  name: string;
  url?: string;
};

export const site: SiteConfig = {
  name: 'ALISHER.DEV',
};

// Canonical and per-language alternates for a page path without the locale ("/", "/projects", …).
export function alternatesFor(
  locale: Locale,
  path: string,
): { canonical: string; languages: Record<string, string> } | undefined {
  if (!site.url) return undefined;
  const at = (l: Locale) => `/${l}${path === '/' ? '' : path}`;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, at(l)]));
  languages['x-default'] = at(defaultLocale);
  return { canonical: at(locale), languages };
}

// Server-side metadata for the localized 404 page (D-027): title, description and noindex in the
// visitor's language, so the raw HTML is correct without JavaScript. Used by the pages that call notFound().
export function notFoundMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    title: dict.notFound.title,
    description: dict.notFound.text,
    robots: { index: false, follow: true },
  };
}
