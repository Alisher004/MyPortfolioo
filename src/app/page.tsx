import type { Metadata } from 'next';
import Link from 'next/link';
import { engineeringNotes } from '@/content/engineering';
import { profile } from '@/content/profile';
import { getFeaturedProjects, getPublishedProject } from '@/content/projects';
import { getHomeSections, type HomeSectionId } from '@/content/sections';
import { canonicalFor } from '@/content/site';
import { AdditionalWorkList, ProjectFeature } from './_components/ProjectFeature';

export const metadata: Metadata = {
  alternates: canonicalFor('/'),
};

// Home page (Phase 05, D-017–D-020; Phase 06, P6-REPLAN; Job-ready V1). Sections are derived from the
// content files: a section appears only when real content exists, and labels are numbered in order.
// All copy comes from the content files and is owner-supplied or owner-approved.
export default function HomePage() {
  const sections = getHomeSections();
  const hasSelectedWork = sections.some((section) => section.id === 'work');

  return (
    <main id="main">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="container">
          <p className="eyebrow">
            {profile.name} — {profile.role}
          </p>
          <h1 id="hero-title" className="hero__title">
            {profile.headline.map((line, i) => (
              <span key={line}>
                {i > 0 ? ' ' : null}
                {line}
              </span>
            ))}
          </h1>
          {hasSelectedWork ? (
            <a className="text-link" href="#work">
              View selected work
            </a>
          ) : null}
        </div>
      </section>

      {sections.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          className="home-section"
          aria-labelledby={`${section.id}-title`}
        >
          <div className="container">
            <p className="section-label">
              {String(i + 1).padStart(2, '0')} — {section.title}
            </p>
            <h2 id={`${section.id}-title`} className="section-title">
              {section.title}
            </h2>
            <SectionBody id={section.id} />
          </div>
        </section>
      ))}
    </main>
  );
}

function SectionBody({ id }: { id: HomeSectionId }) {
  switch (id) {
    case 'introduction':
      return <p className="intro__text">{profile.introduction}</p>;

    case 'work':
      return (
        <>
          <div className="projects__list">
            {getFeaturedProjects().map((project, i) => (
              <ProjectFeature
                key={project.slug}
                project={project}
                index={String(i + 1).padStart(2, '0')}
                headingLevel="h3"
              />
            ))}
          </div>
          <AdditionalWorkList />
        </>
      );

    case 'engineering':
      return (
        <ul className="entry-list">
          {engineeringNotes.map((note) => {
            const project = note.projectSlug ? getPublishedProject(note.projectSlug) : undefined;
            return (
              <li key={note.id} className="entry">
                <h3 className="entry__title">{note.title}</h3>
                <p className="entry__text">{note.summary}</p>
                {project ? (
                  <Link className="text-link" href={`/projects/${project.slug}`}>
                    {project.title} case study
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      );

    case 'about':
      return (
        <div className="prose">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      );

    case 'experience':
      return (
        <ol className="entry-list">
          {profile.experience.map((entry) => (
            <li key={`${entry.organization}-${entry.role}-${entry.start}`} className="entry">
              <p className="entry__meta">
                <span>
                  {entry.start} – {entry.end ?? 'Present'}
                </span>
                {entry.location ? <span>{entry.location}</span> : null}
              </p>
              <h3 className="entry__title">
                {entry.role}, {entry.organization}
              </h3>
              {entry.keyFact ? <p className="entry__key">{entry.keyFact}</p> : null}
              {entry.summary ? <p className="entry__text">{entry.summary}</p> : null}
              {entry.highlights && entry.highlights.length > 0 ? (
                <ul className="entry__highlights">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
              {entry.link ? (
                <a className="text-link entry__link" href={entry.link.href}>
                  {entry.link.label}
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      );

    case 'contact':
      return (
        <ul className="contact-list">
          {profile.contact.email ? (
            <li>
              <a className="text-link" href={`mailto:${profile.contact.email}`}>
                {profile.contact.email}
              </a>
            </li>
          ) : null}
          {profile.contact.links.map((link) => (
            <li key={link.href}>
              <a className="text-link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      );
  }
}
