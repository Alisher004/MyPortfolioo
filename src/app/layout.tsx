import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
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

export const metadata: Metadata = {
  title: {
    default: 'ALISHER.DEV — Frontend Developer',
    template: '%s — ALISHER.DEV',
  },
  description:
    'Frontend developer focused on building meaningful digital products through thoughtful engineering, clean architecture, and purposeful design.',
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
