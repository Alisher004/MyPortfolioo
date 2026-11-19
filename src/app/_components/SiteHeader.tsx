// Site header (D-020): wordmark + primary navigation. Server Component, no client JS.
// Navigation lists only destinations with real content (P6-REPLAN, Job-ready V1); on narrow screens the
// links wrap below the wordmark instead of using a JavaScript disclosure menu (D-023).
import Link from 'next/link';
import { getNavLinks } from '@/content/sections';
import { site } from '@/content/site';

export function SiteHeader() {
  const navLinks = getNavLinks();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="wordmark" href="/">
          {site.name}
        </Link>
        {navLinks.length > 0 ? (
          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-link" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
