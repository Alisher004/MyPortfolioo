// Site footer (D-019, D-020): identity, copyright, and a link back to the top. Server Component.
import Link from 'next/link';
import { profile } from '@/content/profile';
import { site } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__identity">
          <span className="site-footer__wordmark">{site.name}</span>
          <span>{profile.role}</span>
        </p>
        <p className="site-footer__copyright">© 2026 {profile.name}</p>
        <Link className="text-link" href="/#top">
          Back to top
        </Link>
      </div>
    </footer>
  );
}
