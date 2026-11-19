import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedProject, getPublishedProjects } from '@/content/projects';
import { alternatesFor, notFoundMetadata } from '@/content/site';
import { href, isLocale, pick, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { ProjectFacts, ProjectLinks, ProjectMedia } from '../../../_components/ProjectFeature';

// Case study (Phase 06; D-026). Only published projects get a page; sections without content are not rendered.
type CaseStudyPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// Unknown slugs are rendered on request so their 404 gets server-side, localized metadata (D-027);
// the page itself still calls notFound() for them.
export const dynamicParams = true;

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getPublishedProject(slug);
  if (!project) return notFoundMetadata(locale);

  return {
    title: project.title,
    description: project.summary ? pick(project.summary, locale) : undefined,
    alternates: alternatesFor(locale, `/projects/${project.slug}`),
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const project = getPublishedProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main id="main" className="case-study">
      <div className="container">
        <Link className="text-link" href={href(locale, '/projects')}>
          {dict.projects.all}
        </Link>
        {project.status ? (
          <p className="project__meta case-study__status">
            <span className="project__status">{dict.projects.status[project.status]}</span>
          </p>
        ) : null}
        <h1 className="case-study__title">{project.title}</h1>
        {project.summary ? <p className="intro__text">{pick(project.summary, locale)}</p> : null}
        <ProjectFacts project={project} locale={locale} />
        <ProjectLinks project={project} locale={locale} />
        <div className="case-study__media">
          <ProjectMedia project={project} locale={locale} sizes="(min-width: 1240px) 1240px, 100vw" />
        </div>

        {project.sections?.map((section) => (
          <section key={section.id} className="case-study__section" aria-labelledby={`section-${section.id}`}>
            <h2 id={`section-${section.id}`} className="section-title">
              {pick(section.title, locale)}
            </h2>
            {pick(section.paragraphs, locale).map((paragraph) => (
              <p key={paragraph} className="case-study__text">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {project.gallery && project.gallery.length > 0 ? (
          <section className="case-study__section" aria-labelledby="gallery-title">
            <h2 id="gallery-title" className="section-title">
              {dict.projects.screenshots}
            </h2>
            <ul className="case-study__gallery">
              {project.gallery.map((image) => (
                <li key={image.src}>
                  <Image
                    className="project-image"
                    src={image.src}
                    alt={pick(image.alt, locale)}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </main>
  );
}
