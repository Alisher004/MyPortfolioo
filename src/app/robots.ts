import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// robots.txt (Job-ready V1). The sitemap line is added only once the public URL is configured.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(site.url ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
