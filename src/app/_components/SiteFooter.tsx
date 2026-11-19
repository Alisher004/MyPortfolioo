// Site footer (D-019, D-020; Job-ready V1; D-026): identity, site map of real routes, project links (case
// studies, then additional work as external links without icons or status notes; D-027, D-028, D-029), contact links with icons, copyright and back to top.
import Link from 'next/link';
import { profile } from '@/content/profile';
import { getFooterLinks } from '@/content/sections';
import { site } from '@/content/site';
import { href, pick, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { ContactLinks } from './ContactLinks';

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { site: siteLinks, projects } = getFooterLinks(locale);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__identity">
            <Link className="wordmark" href={href(locale, '/')}>
              {site.name}
            </Link>
            <p className="site-footer__role">{pick(profile.role, locale)}</p>
          </div>

          <nav className="site-footer__col" aria-label={dict.footer.nav}>
            <h2 className="site-footer__heading">{dict.footer.site}</h2>
            <ul className="site-footer__list">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link className="footer-link" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {projects.length > 0 ? (
            <nav className="site-footer__col" aria-label={dict.footer.projectLinks}>
              <h2 className="site-footer__heading">{dict.footer.projectLinks}</h2>
              <ul className="site-footer__list">
                {projects.map((link) =>
                  link.external ? (
                    <li key={link.href}>
                      <a className="footer-link" href={link.href}>
                        {link.label}
                        <span className="visually-hidden"> ({dict.footer.external})</span>
                      </a>
                    </li>
                  ) : (
                    <li key={link.href}>
                      <Link className="footer-link" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          ) : null}

          <div className="site-footer__col">
            <h2 className="site-footer__heading">{dict.footer.contact}</h2>
            <ContactLinks variant="footer" locale={locale} />
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 {profile.name}</p>
          <Link className="text-link" href={`${href(locale, '/')}#top`}>
            {dict.footer.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  );
}
