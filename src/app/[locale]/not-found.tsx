'use client';

// Custom 404 per language (Phase 06; D-026): renders inside the [locale] layout, so the dark theme and header
// apply. not-found files receive no params, so the language is read from the URL (useParams). The title and
// description are set on the server by the pages that call notFound() (D-027), not here.
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { defaultLocale, href, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = isLocale(params?.locale) ? params.locale : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <main id="main" className="projects">
      <div className="container">
        <p className="section-label">{dict.notFound.label}</p>
        <h1 className="section-title">{dict.notFound.title}</h1>
        <p className="intro__text">{dict.notFound.text}</p>
        <Link className="text-link" href={href(locale, '/')}>
          {dict.notFound.back}
        </Link>
      </div>
    </main>
  );
}
