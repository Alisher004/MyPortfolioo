// Contact links with icons (Job-ready V1; D-026), shared by the Contact section and the footer.
// Only owner-supplied contacts are shown; each link has a visible text label (icons are decorative).
import { profile } from '@/content/profile';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Icon } from './Icon';

export function ContactLinks({ variant, locale }: { variant: 'section' | 'footer'; locale: Locale }) {
  const dict = getDictionary(locale);
  const { email, links } = profile.contact;
  if (!email && links.length === 0) return null;

  const className = variant === 'section' ? 'contact-list' : 'site-footer__list';
  const linkClass = variant === 'section' ? 'contact-link' : 'footer-link footer-link--icon';

  return (
    <ul className={className}>
      {email ? (
        <li>
          <a className={linkClass} href={`mailto:${email}`}>
            <Icon name="mail" />
            <span>{variant === 'section' ? email : dict.footer.email}</span>
          </a>
        </li>
      ) : null}
      {links.map((link) => (
        <li key={link.href}>
          <a className={linkClass} href={link.href}>
            <Icon name={link.icon ?? 'external'} />
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
