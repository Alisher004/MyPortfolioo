// Site header (D-020): wordmark + primary navigation. Server Component, no client JS.
// Navigation lists only sections that exist on the page (D-017).
import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="wordmark" href="/">
          ALISHER.DEV
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            <li>
              <Link className="text-link" href="/#work">
                Work
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
