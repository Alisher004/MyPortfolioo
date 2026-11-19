// Home sections and primary navigation (Job-ready V1). Derived from the content files, so a section
// and its navigation link appear only when real content exists.
import { engineeringNotes } from './engineering';
import { hasContact, profile } from './profile';
import { getFeaturedProjects, getPublishedProjects } from './projects';

export type HomeSectionId = 'introduction' | 'work' | 'engineering' | 'about' | 'experience' | 'contact';

export type HomeSection = {
  id: HomeSectionId;
  title: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export function getHomeSections(): HomeSection[] {
  const sections: HomeSection[] = [{ id: 'introduction', title: 'Introduction' }];

  if (getFeaturedProjects().length > 0) sections.push({ id: 'work', title: 'Selected work' });
  if (engineeringNotes.length > 0) sections.push({ id: 'engineering', title: 'Engineering' });
  if (profile.about.length > 0) sections.push({ id: 'about', title: 'About' });
  if (profile.experience.length > 0) sections.push({ id: 'experience', title: 'Experience' });
  if (hasContact()) sections.push({ id: 'contact', title: 'Contact' });

  return sections;
}

export function getNavLinks(): NavLink[] {
  const links: NavLink[] = [];

  if (getPublishedProjects().length > 0) links.push({ label: 'Work', href: '/projects' });

  for (const section of getHomeSections()) {
    if (section.id === 'introduction' || section.id === 'work') continue;
    links.push({ label: section.title, href: `/#${section.id}` });
  }

  return links;
}
