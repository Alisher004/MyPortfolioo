import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import '../globals.css';
import { profile } from '@/content/profile';
import { alternatesFor, site } from '@/content/site';
import { isLocale, locales, ogLocales, pick } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Reveal } from '../_components/Reveal';
import { SiteFooter } from '../_components/SiteFooter';
import { SiteHeader } from '../_components/SiteHeader';
import {
  manropeLatin,
  manropeLatinExt,
  manropeCyrillic,
  manropeCyrillicExt,
  interLatin,
  interLatinExt,
  interCyrillic,
  interCyrillicExt,
  jetbrainsMonoLatin,
  jetbrainsMonoLatinExt,
  jetbrainsMonoCyrillic,
  jetbrainsMonoCyrillicExt,
} from '../fonts';

// Root layout per language (D-026): /en, /ru and /ky are generated statically; any other first segment is
// handled by src/proxy.ts. Applying each --nf-* variable class keeps every font's @font-face CSS in the bundle.
const fontVariableClasses = [
  manropeLatin.variable,
  manropeLatinExt.variable,
  manropeCyrillic.variable,
  manropeCyrillicExt.variable,
  interLatin.variable,
  interLatinExt.variable,
  interCyrillic.variable,
  interCyrillicExt.variable,
  jetbrainsMonoLatin.variable,
  jetbrainsMonoLatinExt.variable,
  jetbrainsMonoCyrillic.variable,
  jetbrainsMonoCyrillicExt.variable,
].join(' ');

type LayoutProps = { children: ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = `${site.name} — ${pick(profile.role, locale)}`;
  const description = pick(profile.introduction, locale);

  return {
    ...(site.url ? { metadataBase: new URL(site.url) } : {}),
    title: { default: title, template: `%s — ${site.name}` },
    description,
    alternates: alternatesFor(locale, '/'),
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#090909',
  colorScheme: 'dark',
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={fontVariableClasses}>
      <body>
        <a className="skip-link" href="#main">
          {dict.nav.skip}
        </a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
        <Reveal />
      </body>
    </html>
  );
}
