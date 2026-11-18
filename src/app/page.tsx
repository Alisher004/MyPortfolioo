import { getFeaturedProjects } from '@/content/projects';
import { ProjectFeature } from './_components/ProjectFeature';

// Home page (Phase 05, D-017–D-020; Phase 06, P6-REPLAN). Experience, About, Contact, and Engineering are
// intentionally omitted until their facts are available (D-017). Selected work and its CTA appear only when a
// published, featured project exists. All copy here is owner-supplied or owner-approved.
export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const hasSelectedWork = featuredProjects.length > 0;

  return (
    <main id="main">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="container">
          <p className="eyebrow">Alisher — Frontend Developer</p>
          <h1 id="hero-title" className="hero__title">
            <span>Building digital experiences.</span> <span>Engineering thoughtful solutions.</span>
          </h1>
          {hasSelectedWork ? (
            <a className="text-link" href="#work">
              View selected work
            </a>
          ) : null}
        </div>
      </section>

      <section id="introduction" className="intro" aria-labelledby="intro-title">
        <div className="container">
          <p className="section-label">01 — Introduction</p>
          <h2 id="intro-title" className="section-title">
            Introduction
          </h2>
          <p className="intro__text">
            Frontend developer focused on building meaningful digital products through thoughtful engineering, clean
            architecture, and purposeful design.
          </p>
        </div>
      </section>

      {hasSelectedWork ? (
        <section id="work" className="work" aria-labelledby="work-title">
          <div className="container">
            <p className="section-label">02 — Selected work</p>
            <h2 id="work-title" className="section-title">
              Selected work
            </h2>
            <div className="projects__list">
              {featuredProjects.map((project, i) => (
                <ProjectFeature
                  key={project.slug}
                  project={project}
                  index={String(i + 1).padStart(2, '0')}
                  headingLevel="h3"
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
