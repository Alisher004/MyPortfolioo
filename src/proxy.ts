// Language routing (D-026). Every page lives under /en, /ru or /ky.
// - A request with a language prefix passes through, and the language is remembered in a cookie.
// - A request without one (e.g. "/", "/projects", an old link) is redirected to the remembered language,
//   else the browser's preferred language, else the default.
// Static files, Next internals, images and metadata files (robots.txt, sitemap.xml, icon.svg) are excluded.
import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isLocale, LOCALE_COOKIE, locales, type Locale } from './i18n/config';

const ONE_YEAR = 60 * 60 * 24 * 365;

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  // "ky-KG,ru;q=0.9,en;q=0.8" -> first supported primary language tag, in order of preference.
  const header = request.headers.get('accept-language') ?? '';
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
    })
    .filter((item) => item.lang && !Number.isNaN(item.q))
    .sort((a, b) => b.q - a.q);
  const match = ranked.find((item) => (locales as readonly string[]).includes(item.lang));
  return match ? (match.lang as Locale) : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split('/')[1];

  if (isLocale(first)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== first) {
      response.cookies.set(LOCALE_COOKIE, first, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' });
    }
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Everything except Next internals and any path with a file extension (images, icon.svg, robots.txt, …).
  matcher: ['/((?!_next/|.*\\.[^/]+$).*)'],
};
