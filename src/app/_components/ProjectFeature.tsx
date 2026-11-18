// Editorial project row (D-018): only owner-approved display text and supplied links.
// No stack, features, or screenshots until they are verified or supplied. Server Component.
type ProjectLink = {
  label: string;
  href: string;
};

type ProjectFeatureProps = {
  index: string;
  title: string;
  status: string;
  purpose?: string;
  links: readonly ProjectLink[];
};

export function ProjectFeature({ index, title, status, purpose, links }: ProjectFeatureProps) {
  const titleId = `project-${index}-title`;

  return (
    <article className="project" aria-labelledby={titleId}>
      <div className="project__body">
        <p className="project__meta">
          <span>Project {index}</span>
          <span>{status}</span>
        </p>
        <h3 id={titleId} className="project__title">
          {title}
        </h3>
        {purpose ? <p className="project__purpose">{purpose}</p> : null}
        <ul className="project__links">
          {links.map((link) => (
            <li key={link.href}>
              <a className="text-link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="placeholder" role="img" aria-label="Project screenshot pending">
        <span className="placeholder__label" aria-hidden="true">
          Project screenshot pending
        </span>
      </div>
    </article>
  );
}
