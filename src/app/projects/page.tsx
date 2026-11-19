import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedProjects } from '@/content/projects';
import { canonicalFor } from '@/content/site';
import { AdditionalWorkList, ProjectFeature } from '../_components/ProjectFeature';

// Projects index (Phase 06). Not shown while no project is published (P6-REPLAN).
// Keep the 404 title explicit when the projects index is unavailable.
export function generateMetadata(): Metadata {
  return getPublishedProjects().length > 0
    ? { title: 'Projects', alternates: canonicalFor('/projects') }
    : { title: 'Page not found' };
}

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  if (projects.length === 0) {
    notFound();
  }

  return (
    <main id="main" className="projects">
      <div className="container">
        <h1 className="section-title">Projects</h1>
        <div className="projects__list">
          {projects.map((project, i) => (
            <ProjectFeature
              key={project.slug}
              project={project}
              index={String(i + 1).padStart(2, '0')}
              headingLevel="h2"
            />
          ))}
        </div>
        <AdditionalWorkList />
      </div>
    </main>
  );
}
