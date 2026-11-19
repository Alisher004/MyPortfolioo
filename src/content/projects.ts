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

export type ProjectStatus = 'Active product' | 'In progress' | 'Completed';

export type Project = (WithoutPreviewImage | WithPreviewImage) & {
  slug: string;
  title: string;
  published: boolean;
  featured: boolean;
  status?: ProjectStatus;
  role?: string;
  stack?: readonly string[]; // only technologies confirmed by the owner or by evidence
  summary?: string;
  gallery?: readonly ProjectImage[];
  liveUrl?: string;
  liveLabel?: string; // link text for `liveUrl`; defaults to "Live demo"
  githubUrl?: string;
  sections?: readonly ProjectSection[];
};

// Smaller website and landing-page work, listed compactly instead of thin case studies.
export type AdditionalWork = {
  title: string;
  url?: string; // omitted while the site cannot be reached; the work is still listed
  note?: string;
};

// Content below is owner-supplied (2026-11-19, Job-ready V1 Workstream 2; D-024). Links were checked
// for reachability on 2026-11-19. Screenshots have not been supplied yet, so the placeholder is shown.
export const projects: readonly Project[] = [
  {
    slug: 'codebilim',
    title: 'CodeBilim',
    published: true,
    featured: true,
    status: 'Active product',
    role: 'Independent — product, frontend and backend',
    stack: ['React'],
    summary:
      'An IT education platform with courses in Kyrgyz and Russian, created and developed independently and live on its own domain.',
    liveUrl: 'https://codebilim.com',
    liveLabel: 'codebilim.com',
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        paragraphs: [
          'CodeBilim is an IT education platform intended to cover several programming directions. Current course directions include programming fundamentals, frontend, Python, Django and databases.',
          'Courses are mainly in Kyrgyz and Russian. The platform offers free lessons and free courses alongside paid learning content.',
        ],
      },
      {
        id: 'role',
        title: 'My role',
        paragraphs: [
          'I created the product on my own: I developed the frontend in React and also built the backend.',
          'I bought and connected the domain and set the site up for Google indexing, so the platform is publicly available at codebilim.com.',
        ],
      },
      {
        id: 'status',
        title: 'Status',
        paragraphs: ['The platform is live and evolving. More courses and directions are planned.'],
      },
    ],
  },
  {
    slug: 'adbook',
    title: 'AdBook',
    published: true,
    featured: true,
    status: 'In progress',
    role: 'Frontend, now frontend and backend',
    stack: ['Next.js'],
    summary: 'A social network for book lovers, built with Next.js. In development and not yet released to production.',
    liveUrl: 'https://adbook-mu.vercel.app',
    liveLabel: 'Preview (sign-in required)',
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        paragraphs: ['AdBook is a large social network project for book lovers, built with Next.js.'],
      },
      {
        id: 'role',
        title: 'My role',
        paragraphs: [
          'I first developed the frontend on my own. I now lead both the frontend and the backend development.',
        ],
      },
      {
        id: 'status',
        title: 'Status',
        paragraphs: ['The project is close to completion but has not been released to production yet.'],
      },
    ],
  },
];

// Test Okurmen is linked from the Okurmen IT Academy experience entry instead of being repeated here.
export const additionalWork: readonly AdditionalWork[] = [
  { title: 'Tour', url: 'https://tour-three-phi.vercel.app' },
  { title: 'Lovio', url: 'https://lovio-azure.vercel.app' },
  // bahatactical.com could not be reached on 2026-11-19; listed without a link until it is available.
  { title: 'Bahatactical', note: 'bahatactical.com' },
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
