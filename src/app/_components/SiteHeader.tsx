// Site header (D-020): wordmark + primary navigation. Server Component, no client JS.
// The Work link appears only when at least one project is published (P6-REPLAN).
import Link from 'next/link';
import { getPublishedProjects } from '@/content/projects';

export function SiteHeader() {
  const hasPublishedProjects = getPublishedProjects().length > 0;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="wordmark" href="/">
          ALISHER.DEV
        </Link>
        {hasPublishedProjects ? (
          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              <li>
                <Link className="text-link" href="/projects">
                  Work
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
