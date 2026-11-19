import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedProject, getPublishedProjects } from '@/content/projects';
import { canonicalFor } from '@/content/site';
import { ProjectFacts, ProjectLinks, ProjectMedia } from '../../_components/ProjectFeature';

// Case study (Phase 06). Only published projects get a page; sections without content are not rendered.
type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProject(slug);

  return project
    ? { title: project.title, description: project.summary, alternates: canonicalFor(`/projects/${project.slug}`) }
    : {};
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getPublishedProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main id="main" className="case-study">
      <div className="container">
        <Link className="text-link" href="/projects">
          All projects
        </Link>
        {project.status ? (
          <p className="project__meta case-study__status">
            <span className="project__status">{project.status}</span>
          </p>
        ) : null}
        <h1 className="case-study__title">{project.title}</h1>
        {project.summary ? <p className="intro__text">{project.summary}</p> : null}
        <ProjectFacts project={project} />
        <ProjectLinks project={project} />
        <div className="case-study__media">
          <ProjectMedia project={project} sizes="(min-width: 1240px) 1240px, 100vw" />
        </div>

        {project.sections?.map((section) => (
          <section key={section.id} className="case-study__section" aria-labelledby={`section-${section.id}`}>
            <h2 id={`section-${section.id}`} className="section-title">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="case-study__text">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {project.gallery && project.gallery.length > 0 ? (
          <section className="case-study__section" aria-labelledby="gallery-title">
            <h2 id="gallery-title" className="section-title">
              Screenshots
            </h2>
            <ul className="case-study__gallery">
              {project.gallery.map((image) => (
                <li key={image.src}>
                  <Image
                    className="project-image"
                    src={image.src}
                    alt={image.alt}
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
