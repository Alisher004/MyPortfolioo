// Home sections and site navigation (Job-ready V1; D-026). Derived from the content files, so a section
// and its links appear only when real content exists. Labels come from the dictionary of the locale.
import { href, pick, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { engineeringNotes } from './engineering';
import { hasContact, profile } from './profile';
import { additionalWork, getFeaturedProjects, getPublishedProjects, projectPath } from './projects';
import { skillGroups } from './skills';

export type HomeSectionId = 'introduction' | 'work' | 'engineering' | 'skills' | 'experience' | 'about' | 'contact';

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export function getHomeSectionIds(): HomeSectionId[] {
  const ids: HomeSectionId[] = ['introduction'];
  if (getFeaturedProjects().length > 0) ids.push('work');
  if (engineeringNotes.length > 0) ids.push('engineering');
  if (skillGroups.some((group) => group.skills.length > 0)) ids.push('skills');
  if (profile.experience.length > 0) ids.push('experience');
  if (pick(profile.about, 'en').length > 0) ids.push('about');
  if (hasContact()) ids.push('contact');
  return ids;
}

// Primary navigation: Work goes to the projects index; the rest are home-page sections.
export function getNavLinks(locale: Locale): NavLink[] {
  const dict = getDictionary(locale);
  const links: NavLink[] = [];

  if (getPublishedProjects().length > 0) links.push({ label: dict.nav.work, href: href(locale, '/projects') });

  for (const id of getHomeSectionIds()) {
    if (id === 'introduction' || id === 'work') continue;
    links.push({ label: dict.sections[id], href: href(locale, `/#${id}`) });
  }

  return links;
}

// Footer site map (real routes only) and project links: case studies first, then additional work.
export function getFooterLinks(locale: Locale): { site: NavLink[]; projects: NavLink[] } {
  const dict = getDictionary(locale);
  const published = getPublishedProjects();
  const site: NavLink[] = [{ label: dict.footer.home, href: href(locale, '/') }];

  if (published.length > 0) site.push({ label: dict.footer.projects, href: href(locale, '/projects') });
  for (const link of getNavLinks(locale)) {
    if (link.href !== href(locale, '/projects')) site.push(link);
  }

  const projects: NavLink[] = [
    ...published.map((project) => ({ label: project.title, href: projectPath(locale, project.slug) })),
    ...additionalWork
      .filter((item) => item.url)
      .map((item) => ({ label: item.title, href: item.url!, external: true })),
  ];

  return { site, projects };
}
