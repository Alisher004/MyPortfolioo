import type { MetadataRoute } from 'next';
import { getPublishedProjects } from '@/content/projects';
import { site } from '@/content/site';

// sitemap.xml (Job-ready V1). Lists only published pages, with absolute URLs; it stays empty until
// the public URL is configured in src/content/site.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) {
    return [];
  }

  const projects = getPublishedProjects();
  const paths = ['/', ...(projects.length > 0 ? ['/projects'] : []), ...projects.map((p) => `/projects/${p.slug}`)];

  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
