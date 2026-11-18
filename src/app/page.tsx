import { ProjectFeature } from './_components/ProjectFeature';

// Home page (Phase 05, D-017–D-020). Experience, About, Contact, and Engineering are intentionally
// omitted until their facts are available (D-017). All copy here is owner-supplied or owner-approved.
export default function HomePage() {
  return (
    <main id="main">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="container">
          <p className="eyebrow">Alisher — Frontend Developer</p>
          <h1 id="hero-title" className="hero__title">
            <span>Building digital experiences.</span> <span>Engineering thoughtful solutions.</span>
          </h1>
          <a className="text-link" href="#work">
            View selected work
          </a>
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

      <section id="work" className="work" aria-labelledby="work-title">
        <div className="container">
          <p className="section-label">02 — Selected work</p>
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <ProjectFeature
            index="01"
            title="CodeBilim"
            status="Case study in preparation"
            purpose="An IT learning platform."
            links={[
              { label: 'Live site', href: 'https://codebilim-phi.vercel.app' },
              { label: 'Source on GitHub', href: 'https://github.com/Alisher004/codebilim' },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
