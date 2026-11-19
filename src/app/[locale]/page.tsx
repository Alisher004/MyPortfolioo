import type { Metadata } from 'next';
import Link from 'next/link';
import { engineeringNotes } from '@/content/engineering';
import { profile } from '@/content/profile';
import { getFeaturedProjects, getPublishedProject, projectPath } from '@/content/projects';
import { getHomeSectionIds, type HomeSectionId } from '@/content/sections';
import { alternatesFor } from '@/content/site';
import { skillGroups } from '@/content/skills';
import { isLocale, pick, type Locale } from '@/i18n/config';
import { formatMonth, getDictionary } from '@/i18n/dictionaries';
import { ContactLinks } from '../_components/ContactLinks';
import { Icon } from '../_components/Icon';
import { AdditionalWorkList, ProjectFeature } from '../_components/ProjectFeature';
import { SkillMark } from '../_components/SkillMark';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { alternates: alternatesFor(locale, '/') } : {};
}

// Home page (Phase 05–06; Job-ready V1; D-026). Sections are derived from the content files: a section
// appears only when real content exists, and labels are numbered in order. All copy comes from the content
// files and the dictionary, in the page's language.
export default async function HomePage({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const sectionIds = getHomeSectionIds();
  const hasSelectedWork = sectionIds.includes('work');

  return (
    <main id="main">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__text">
            <p className="eyebrow hero__item">
              {profile.name} — {pick(profile.role, locale)}
            </p>
            <h1 id="hero-title" className="hero__title hero__item">
              {pick(profile.headline, locale).map((line, i) => (
                <span key={line}>
                  {i > 0 ? ' ' : null}
                  {line}
                </span>
              ))}
            </h1>
            {hasSelectedWork ? (
              <a className="button hero__item" href="#work">
                {dict.hero.cta}
              </a>
            ) : null}
          </div>
          {/* Owner-supplied coding illustration (D-025): a 300px animated WebP prepared from the 150px GIF
              (which stays as fallback), a still frame for reduced motion; fixed aspect ratio, so no layout shift. */}
          <picture className="hero__visual hero__item">
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/hero/coding-poster.webp" type="image/webp" />
            <source srcSet="/images/hero/coding.webp" type="image/webp" />
            <img src="/images/hero/coding.gif" alt="" width={300} height={300} decoding="async" fetchPriority="low" />
          </picture>
        </div>
      </section>

      {sectionIds.map((id, i) => (
        <section key={id} id={id} className="home-section" aria-labelledby={`${id}-title`}>
          <div className="container" data-reveal>
            <p className="section-label">
              {String(i + 1).padStart(2, '0')} — {dict.sections[id]}
            </p>
            <h2 id={`${id}-title`} className="section-title">
              {dict.sections[id]}
            </h2>
            <SectionBody id={id} locale={locale} />
          </div>
        </section>
      ))}
    </main>
  );
}

function SectionBody({ id, locale }: { id: HomeSectionId; locale: Locale }) {
  const dict = getDictionary(locale);

  switch (id) {
    case 'introduction':
      return <p className="intro__text">{pick(profile.introduction, locale)}</p>;

    case 'work':
      return (
        <>
          <div className="projects__list">
            {getFeaturedProjects().map((project, i) => (
              <ProjectFeature
                key={project.slug}
                project={project}
                locale={locale}
                index={String(i + 1).padStart(2, '0')}
                headingLevel="h3"
              />
            ))}
          </div>
          <AdditionalWorkList locale={locale} />
        </>
      );

    case 'engineering':
      return (
        <ul className="entry-list entry-list--grid">
          {engineeringNotes.map((note) => {
            const project = note.projectSlug ? getPublishedProject(note.projectSlug) : undefined;
            return (
              <li key={note.id} className="entry">
                <h3 className="entry__title">{pick(note.title, locale)}</h3>
                <p className="entry__text">{pick(note.summary, locale)}</p>
                {project ? (
                  <Link className="text-link" href={projectPath(locale, project.slug)}>
                    {project.title} {dict.projects.caseStudy}
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      );

    case 'about':
      return (
        <div className="about">
          <div className="prose">
            {pick(profile.about, locale).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {/* Owner-supplied illustration (My-Portfolio-V2 icon.svg) with a typing animation on the screen:
              animated WebP, GIF fallback, still frame for reduced motion. Decorative, so alt is empty. */}
          <picture className="about__visual">
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/about/working-still.webp" type="image/webp" />
            <source srcSet="/images/about/working.webp" type="image/webp" />
            <img src="/images/about/working.gif" alt="" width={960} height={904} loading="lazy" decoding="async" />
          </picture>
        </div>
      );

    case 'experience':
      // Experience list left, owner-supplied key highlights right (D-028); stacked under 1024px.
      return (
        <div className={profile.keyHighlights?.length ? 'experience experience--with-aside' : 'experience'}>
          <div className="experience__main">
            {profile.teaching ? (
              <p className="teaching-note">
                <Icon name="cap" />
                <span>
                  {dict.experience.teaching}: {pick(profile.teaching, locale)}
                </span>
              </p>
            ) : null}
            <ol className="entry-list">
              {profile.experience.map((entry) => (
                <li key={`${entry.organization}-${entry.start}`} className="entry">
                  <p className="entry__meta">
                    <span>
                      {formatMonth(entry.start, locale)} – {entry.end ? formatMonth(entry.end, locale) : dict.experience.present}
                    </span>
                  </p>
                  <h3 className="entry__title">
                    {pick(entry.role, locale)}, {entry.organization}
                  </h3>
                  {entry.keyFact ? <p className="entry__key">{pick(entry.keyFact, locale)}</p> : null}
                  {entry.summary ? <p className="entry__text">{pick(entry.summary, locale)}</p> : null}
                  {entry.highlights && pick(entry.highlights, locale).length > 0 ? (
                    <ul className="entry__highlights">
                      {pick(entry.highlights, locale).map((highlight) => (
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
          </div>
          {profile.keyHighlights?.length ? (
            <aside className="highlights" aria-labelledby="highlights-title">
              <h3 id="highlights-title" className="highlights__title">
                {dict.experience.highlights}
              </h3>
              <ul className="highlights__list">
                {profile.keyHighlights.map((item) => (
                  <li key={pick(item.label, 'en')} className="highlight">
                    {typeof item.value === 'string' ? (
                      <span className="highlight__value">{item.value}</span>
                    ) : (
                      <span className="highlight__value highlight__value--text">{pick(item.value, locale)}</span>
                    )}
                    <span className="highlight__label">{pick(item.label, locale)}</span>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      );

    case 'skills':
      return (
        <div className="skills">
          {skillGroups
            .filter((group) => group.skills.length > 0)
            .map((group) => (
              <div key={group.level} className={`skills__group skills__group--${group.level}`}>
                <h3 className="skills__level">
                  <span className="skills__dot" aria-hidden="true" />
                  {dict.skills[group.level]}
                  <span className="skills__count">{group.skills.length}</span>
                </h3>
                <ul className="skills__list">
                  {group.skills.map((skill) => {
                    const name = typeof skill.name === 'string' ? skill.name : pick(skill.name, locale);
                    return (
                      <li key={name} className="skill">
                        <SkillMark skill={skill} />
                        <span>{name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
        </div>
      );

    case 'contact':
      return <ContactLinks variant="section" locale={locale} />;
  }
}
