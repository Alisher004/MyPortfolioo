// Engineering notes (Job-ready V1, Phase 07 scope): short explanations of real technical work.
// Each statement is owner-supplied (2026-11-19) or confirmed by a public check; no source code of these
// projects was available, so no architecture, security or performance claims are made.
// An empty list hides the Engineering section and its navigation link.

export type EngineeringNote = {
  id: string;
  title: string;
  summary: string;
  projectSlug?: string; // linked only when that project is published
};

export const engineeringNotes: readonly EngineeringNote[] = [
  {
    id: 'codebilim-end-to-end',
    title: 'Owning a product from code to public release',
    summary:
      'On CodeBilim I built the React frontend and the backend myself, then bought and connected the domain and set the site up for Google indexing, so the product runs publicly at codebilim.com.',
    projectSlug: 'codebilim',
  },
  {
    id: 'adbook-frontend-to-full-stack',
    title: 'Growing from frontend to full-stack ownership',
    summary:
      'AdBook started with me building the Next.js frontend alone. As the project grew, I took over the backend as well, and I now lead development on both sides.',
    projectSlug: 'adbook',
  },
];
