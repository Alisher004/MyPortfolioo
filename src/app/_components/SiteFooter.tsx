// Site footer (D-019, D-020): identity, copyright, and a link back to the top. Server Component.
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__identity">
          <span className="site-footer__wordmark">ALISHER.DEV</span>
          <span>Frontend Developer</span>
        </p>
        <p className="site-footer__copyright">© 2026 Alisher</p>
        <Link className="text-link" href="/#top">
          Back to top
        </Link>
      </div>
    </footer>
  );
}
