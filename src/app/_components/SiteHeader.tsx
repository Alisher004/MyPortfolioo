// Site header (D-020, D-023, D-025, D-026): fixed at the top on every screen. Desktop shows the full
// navigation and the language switcher; under 768px the switcher stays in the bar and a burger opens the
// menu. Navigation lists only destinations with real content, in the page's language.
import Link from 'next/link';
import { getNavLinks } from '@/content/sections';
import { site } from '@/content/site';
import { href, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNav } from './MobileNav';

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const navLinks = getNavLinks(locale);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="wordmark" href={href(locale, '/')}>
          {site.name}
        </Link>
        <div className="site-header__end">
          {navLinks.length > 0 ? (
            <nav className="site-nav" aria-label={dict.nav.primary}>
              <ul className="site-nav__list">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link className="nav-link" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <LanguageSwitcher locale={locale} label={dict.nav.language} />
          {navLinks.length > 0 ? (
            <MobileNav
              links={navLinks}
              labels={{ open: dict.nav.openMenu, close: dict.nav.closeMenu, primary: dict.nav.primary }}
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}
