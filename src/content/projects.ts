// Project content model (Phase 06, owner decisions P6-A and P6-REPLAN).
// Only verified, owner-approved content is published. `liveUrl` and `githubUrl` are added only
// after they are verified; unpublished projects never appear in the public interface.

export type ProjectImage = {
  src: string; // local file under public/, e.g. /projects/<slug>/<file>
  alt: string;
  width: number;
  height: number;
};

// A preview image requires its alt text and dimensions; without an image none of them are set.
type WithoutPreviewImage = {
  image?: undefined;
  imageAlt?: undefined;
  imageWidth?: undefined;
  imageHeight?: undefined;
};

type WithPreviewImage = {
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

export type ProjectSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};

export type Project = (WithoutPreviewImage | WithPreviewImage) & {
  slug: string;
  title: string;
  published: boolean;
  featured: boolean;
  summary?: string;
  gallery?: readonly ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  sections?: readonly ProjectSection[];
};

export const projects: readonly Project[] = [
  {
    // Unpublished until its content is verified (P6-REPLAN). Links are omitted: the repository
    // required sign-in on 2026-11-18 and the live site has not been verified.
    slug: 'codebilim',
    title: 'CodeBilim',
    published: false,
    featured: false,
    summary: 'An IT learning platform.',
  },
];

export function getPublishedProjects(): Project[] {
  return projects.filter((project) => project.published);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.published && project.featured);
}

export function getPublishedProject(slug: string): Project | undefined {
  return projects.find((project) => project.published && project.slug === slug);
}
