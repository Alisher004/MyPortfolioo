import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
