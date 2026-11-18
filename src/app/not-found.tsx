import type { Metadata } from 'next';
import Link from 'next/link';

// Custom 404 (Phase 06): renders inside the root layout, so the site's dark theme and header apply.
export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main id="main" className="projects">
      <div className="container">
        <p className="section-label">404</p>
        <h1 className="section-title">Page not found</h1>
        <p className="intro__text">The page you are looking for does not exist.</p>
        <Link className="text-link" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
