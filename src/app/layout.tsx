import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { SiteFooter } from './_components/SiteFooter';
import { SiteHeader } from './_components/SiteHeader';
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
} from './fonts';

// Applying each --nf-* variable class keeps every font's @font-face CSS in the bundle.
// These variables are not used for styling; font stacks live in globals.css.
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

const defaultTitle = `${site.name} — ${profile.role}`;

// `metadataBase` is set only once `site.url` is configured (src/content/site.ts). Canonical URLs are
// set per page (canonicalFor), so 404 pages and other routes never point at the home page.
export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: {
    default: defaultTitle,
    template: `%s — ${site.name}`,
  },
  description: profile.introduction,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: defaultTitle,
    description: profile.introduction,
    locale: 'en',
  },
};

export const viewport: Viewport = {
  themeColor: '#090909',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={fontVariableClasses}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
