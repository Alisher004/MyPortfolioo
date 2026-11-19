// Project card (Phase 06; D-026): links to the project's case study. Shows only verified links and a
// genuine image, or a labeled placeholder; never a synthetic screenshot. Server Component.
import Image from 'next/image';
import Link from 'next/link';
import { additionalWork, projectPath, type Project } from '@/content/projects';
import { pick, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

// Preview image, or the neutral placeholder when no owner-supplied image exists.
export function ProjectMedia({ project, locale, sizes }: { project: Project; locale: Locale; sizes: string }) {
  const dict = getDictionary(locale);

  if (project.image === undefined) {
    return (
      <div className="placeholder" role="img" aria-label={`${project.title}: ${dict.projects.screenshotPending}`}>
        <span className="placeholder__title" aria-hidden="true">
          {project.title}
        </span>
        <span className="placeholder__label" aria-hidden="true">
          {dict.projects.screenshotPending}
        </span>
      </div>
    );
  }

  return (
    <Image
      className="project-image"
      src={project.image}
      alt={pick(project.imageAlt, locale)}
      width={project.imageWidth}
      height={project.imageHeight}
      sizes={sizes}
    />
  );
}

// External links open in the same tab (D-020). A missing link renders nothing.
export function ProjectLinks({ project, locale }: { project: Project; locale: Locale }) {
  const dict = getDictionary(locale);
  if (!project.liveUrl && !project.githubUrl) {
    return null;
  }

  return (
    <ul className="project__links">
      {project.liveUrl ? (
        <li>
          <a className="text-link" href={project.liveUrl}>
            {project.liveLabel ? pick(project.liveLabel, locale) : dict.projects.liveDemo}
          </a>
        </li>
      ) : null}
      {project.githubUrl ? (
        <li>
          <a className="text-link" href={project.githubUrl}>
            {dict.projects.github}
          </a>
        </li>
      ) : null}
    </ul>
  );
}

// Role and confirmed stack, shown on the card and the case study.
export function ProjectFacts({ project, locale }: { project: Project; locale: Locale }) {
  const dict = getDictionary(locale);
  if (!project.role && !project.stack?.length) {
    return null;
  }

  return (
    <dl className="project__facts">
      {project.role ? (
        <div>
          <dt>{dict.projects.role}</dt>
          <dd>{pick(project.role, locale)}</dd>
        </div>
      ) : null}
      {project.stack?.length ? (
        <div>
          <dt>{dict.projects.stack}</dt>
          <dd>{project.stack.join(', ')}</dd>
        </div>
      ) : null}
    </dl>
  );
}

// Additional work (D-027, D-028): every item is a card of the same design (type, title, description,
// role, confirmed stack, address, link, status). Fields that are not known are left out, never filled in.
// The whole card is clickable (stretched link). Renders nothing when empty.
export function AdditionalWorkList({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  if (additionalWork.length === 0) {
    return null;
  }

  return (
    <div className="additional-work">
      <h3 className="additional-work__title">{dict.projects.additionalTitle}</h3>
      <p className="additional-work__intro">{dict.projects.additionalIntro}</p>
      <ul className="work-cards">
        {additionalWork.map((item) => (
          <li key={item.title} className={item.unavailable ? 'work-card work-card--off' : 'work-card'}>
            <p className="project__meta">
              <span>{item.kind ? dict.projects.kind[item.kind] : dict.projects.website}</span>
              {item.unavailable ? (
                <span className="project__status project__status--off">{dict.projects.unavailable}</span>
              ) : null}
            </p>
            <h4 className="work-card__title">{item.title}</h4>
            {item.description ? <p className="work-card__text">{pick(item.description, locale)}</p> : null}
            {item.note ? <p className="work-card__text">{item.note}</p> : null}
            {item.role || item.stack?.length ? (
              <dl className="project__facts">
                {item.role ? (
                  <div>
                    <dt>{dict.projects.role}</dt>
                    <dd>{pick(item.role, locale)}</dd>
                  </div>
                ) : null}
                {item.stack?.length ? (
                  <div>
                    <dt>{dict.projects.stack}</dt>
                    <dd>{item.stack.join(', ')}</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
            {item.url ? (
              <>
                <p className="work-card__host">{displayAddress(item.url)}</p>
                {/* Same tab, like every external link on the site (D-020). */}
                <a className="text-link work-card__link" href={item.url}>
                  {item.unavailable ? dict.projects.visitUnavailable : dict.projects.visit}
                  <span className="visually-hidden">: {item.title}</span>
                </a>
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

// "https://example.com/path/" -> "example.com/path"
function displayAddress(url: string): string {
  const { host, pathname } = new URL(url);
  return `${host}${pathname.replace(/\/$/, '')}`;
}

type ProjectFeatureProps = {
  project: Project;
  locale: Locale;
  index: string;
  headingLevel: 'h2' | 'h3';
};

export function ProjectFeature({ project, locale, index, headingLevel: Heading }: ProjectFeatureProps) {
  const dict = getDictionary(locale);
  const titleId = `project-${project.slug}-title`;

  return (
    <article className="project" aria-labelledby={titleId}>
      <div className="project__body">
        <p className="project__meta">
          <span>
            {dict.projects.project} {index}
          </span>
          {project.status ? <span className="project__status">{dict.projects.status[project.status]}</span> : null}
        </p>
        <Heading id={titleId} className="project__title">
          {/* Stretched link: the whole card opens the case study without nesting links. */}
          <Link className="project__title-link" href={projectPath(locale, project.slug)}>
            {project.title}
          </Link>
        </Heading>
        {project.summary ? <p className="project__purpose">{pick(project.summary, locale)}</p> : null}
        <ProjectFacts project={project} locale={locale} />
        <ProjectLinks project={project} locale={locale} />
      </div>
      <div className="project__media">
        <ProjectMedia project={project} locale={locale} sizes="(min-width: 1024px) 58vw, 100vw" />
      </div>
    </article>
  );
}
