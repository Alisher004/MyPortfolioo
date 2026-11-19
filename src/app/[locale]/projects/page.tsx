import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedProjects } from '@/content/projects';
import { alternatesFor, notFoundMetadata } from '@/content/site';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { AdditionalWorkList, ProjectFeature } from '../../_components/ProjectFeature';

type PageProps = { params: Promise<{ locale: string }> };

// Projects index (Phase 06; D-026). Not shown while no project is published (P6-REPLAN).
// Keep the 404 title explicit when the projects index is unavailable.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return getPublishedProjects().length > 0
    ? { title: dict.projects.title, alternates: alternatesFor(locale, '/projects') }
    : notFoundMetadata(locale);
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const projects = getPublishedProjects();

  if (projects.length === 0) {
    notFound();
  }

  return (
    <main id="main" className="projects">
      <div className="container">
        <h1 className="section-title">{dict.projects.title}</h1>
        <div className="projects__list">
          {projects.map((project, i) => (
            <ProjectFeature
              key={project.slug}
              project={project}
              locale={locale}
              index={String(i + 1).padStart(2, '0')}
              headingLevel="h2"
            />
          ))}
        </div>
        <AdditionalWorkList locale={locale} />
      </div>
    </main>
  );
}
