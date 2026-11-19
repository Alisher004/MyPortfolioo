import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { notFoundMetadata } from '@/content/site';
import { defaultLocale, isLocale } from '@/i18n/config';

// Any unknown path under a language (e.g. /en/unknown) renders that language's 404 page (D-026).
// Without this catch-all, unmatched URLs would fall back to Next's default 404, because the root layout
// lives in [locale] and next.config.ts is not changed to enable `global-not-found`.
// The 404 title and description are set here on the server, in the page's language (D-027).
type CatchAllProps = {
  params: Promise<{ locale: string; rest: string[] }>;
};

export async function generateMetadata({ params }: CatchAllProps): Promise<Metadata> {
  const { locale } = await params;
  return notFoundMetadata(isLocale(locale) ? locale : defaultLocale);
}

export default function CatchAll() {
  notFound();
}
