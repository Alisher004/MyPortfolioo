import type { MetadataRoute } from 'next';
import { getPublishedProjects } from '@/content/projects';
import { site } from '@/content/site';
import { defaultLocale, locales } from '@/i18n/config';

// sitemap.xml (Job-ready V1; D-026). Lists only published pages in every language, with absolute URLs and
// hreflang alternates; it stays empty until the public URL is configured in src/content/site.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) {
    return [];
  }

  const projects = getPublishedProjects();
  const paths = ['', ...(projects.length > 0 ? ['/projects'] : []), ...projects.map((p) => `/projects/${p.slug}`)];
  const url = (locale: string, path: string) => new URL(`/${locale}${path}`, site.url).toString();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, url(l, path)])),
          'x-default': url(defaultLocale, path),
        },
      },
    })),
  );
}
