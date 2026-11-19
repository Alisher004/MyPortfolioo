// Project card (Phase 06): links to the project's case study. Shows only verified links and a
// genuine image, or a labeled placeholder; never a synthetic screenshot. Server Component.
import Image from 'next/image';
import Link from 'next/link';
import { additionalWork, type Project } from '@/content/projects';

// Preview image, or the neutral placeholder when no owner-supplied image exists.
export function ProjectMedia({ project, sizes }: { project: Project; sizes: string }) {
  if (project.image === undefined) {
    return (
      <div className="placeholder" role="img" aria-label="Project screenshot pending">
        <span className="placeholder__label" aria-hidden="true">
          Project screenshot pending
        </span>
      </div>
    );
  }

  return (
    <Image
      className="project-image"
      src={project.image}
      alt={project.imageAlt}
      width={project.imageWidth}
      height={project.imageHeight}
      sizes={sizes}
    />
  );
}

// External links open in the same tab (D-020). A missing link renders nothing.
export function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) {
    return null;
  }

  return (
    <ul className="project__links">
      {project.liveUrl ? (
        <li>
          <a className="text-link" href={project.liveUrl}>
            {project.liveLabel ?? 'Live demo'}
          </a>
        </li>
      ) : null}
      {project.githubUrl ? (
        <li>
          <a className="text-link" href={project.githubUrl}>
            GitHub
          </a>
        </li>
      ) : null}
    </ul>
  );
}

// Role and confirmed stack, shown on the card and the case study.
export function ProjectFacts({ project }: { project: Project }) {
  if (!project.role && !project.stack?.length) {
    return null;
  }

  return (
    <dl className="project__facts">
      {project.role ? (
        <div>
          <dt>Role</dt>
          <dd>{project.role}</dd>
        </div>
      ) : null}
      {project.stack?.length ? (
        <div>
          <dt>Stack</dt>
          <dd>{project.stack.join(', ')}</dd>
        </div>
      ) : null}
    </dl>
  );
}

// Compact list of smaller website work (no case studies). Renders nothing when empty.
export function AdditionalWorkList() {
  if (additionalWork.length === 0) {
    return null;
  }

  return (
    <div className="additional-work">
      <h3 className="additional-work__title">Additional work</h3>
      <p className="additional-work__intro">Smaller websites and landing pages built to order.</p>
      <ul className="additional-work__list">
        {additionalWork.map((item) => (
          <li key={item.title}>
            {item.url ? (
              <a className="text-link" href={item.url}>
                {item.title}
              </a>
            ) : (
              <span className="additional-work__unlinked">{item.title}</span>
            )}
            {item.note ? <span className="additional-work__note">{item.note}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

type ProjectFeatureProps = {
  project: Project;
  index: string;
  headingLevel: 'h2' | 'h3';
};

export function ProjectFeature({ project, index, headingLevel: Heading }: ProjectFeatureProps) {
  const titleId = `project-${project.slug}-title`;

  return (
    <article className="project" aria-labelledby={titleId}>
      <div className="project__body">
        <p className="project__meta">
          <span>Project {index}</span>
          {project.status ? <span className="project__status">{project.status}</span> : null}
        </p>
        <Heading id={titleId} className="project__title">
          {/* Stretched link: the whole card opens the case study without nesting links. */}
          <Link className="project__title-link" href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </Heading>
        {project.summary ? <p className="project__purpose">{project.summary}</p> : null}
        <ProjectFacts project={project} />
        <ProjectLinks project={project} />
      </div>
      <div className="project__media">
        <ProjectMedia project={project} sizes="(min-width: 1024px) 58vw, 100vw" />
      </div>
    </article>
  );
}
