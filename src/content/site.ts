// Site configuration (Job-ready V1). `url` is the public origin once hosting is decided, e.g.
// "https://example.vercel.app". While it is unset, canonical URLs, Open Graph URLs and sitemap
// entries are omitted rather than guessed.

export type SiteConfig = {
  name: string;
  url?: string;
};

export const site: SiteConfig = {
  name: 'ALISHER.DEV',
};

// Per-page canonical path (resolved against `metadataBase`); omitted while `site.url` is unset.
export function canonicalFor(path: string): { canonical: string } | undefined {
  return site.url ? { canonical: path } : undefined;
}
