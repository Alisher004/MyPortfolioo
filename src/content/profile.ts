// Owner profile (Job-ready V1): the single source for personal content.
// Only owner-supplied facts belong here. An empty `about`, `experience` or `contact` hides its section
// and its navigation link; nothing is shown in place of missing facts.

export type ContactLink = {
  label: string; // e.g. "GitHub", "LinkedIn"
  href: string; // public URL supplied by the owner
};

export type ExperienceEntry = {
  organization: string;
  role: string;
  start: string; // as supplied by the owner, e.g. "2024" or "Mar 2024"
  end?: string; // omit for a current role
  location?: string;
  keyFact?: string; // one short, owner-supplied fact shown with emphasis
  summary?: string;
  highlights?: readonly string[];
  link?: ContactLink; // related public site
};

export type Profile = {
  name: string;
  role: string;
  headline: readonly string[];
  introduction: string;
  about: readonly string[]; // paragraphs
  experience: readonly ExperienceEntry[];
  contact: {
    email?: string;
    links: readonly ContactLink[];
  };
};

// Copy below is owner-supplied (CONTENT_FACTS.md, D-019; Job-ready V1 Workstream 2, 2026-11-19).
export const profile: Profile = {
  name: 'Alisher',
  role: 'Frontend Developer | React | Next.js',
  headline: ['Building digital experiences.', 'Engineering thoughtful solutions.'],
  introduction:
    'Frontend developer focused on building meaningful digital products through thoughtful engineering, clean architecture, and purposeful design.',
  about: [
    'I am a frontend developer working with React and Next.js. I build my own products end to end: CodeBilim, an IT education platform that I created and run on both the frontend and the backend, and AdBook, a social network for book lovers that is close to completion.',
    'I have also led a team: at Edubot I joined as an intern and became Team Lead from the second month, coordinating a team of ten. Since then I have taught programming to more than 180 students.',
    'I am looking for a frontend developer role where I can keep growing toward senior-level engineering.',
  ],
  experience: [
    {
      organization: 'IT-Adis',
      role: 'Programming Instructor',
      start: 'Aug 2026',
      end: 'Nov 2026',
    },
    {
      organization: 'Okurmen IT Academy',
      role: 'Programming / IT Instructor',
      start: 'Jan 2025',
      end: 'Aug 2026',
      keyFact: '180+ students taught',
      highlights: ['Some of my former students have since found IT jobs or freelance work.'],
      link: { label: 'Test Okurmen', href: 'https://test-okurmen.vercel.app' },
    },
    {
      organization: 'Edubot',
      role: 'Team Lead',
      start: 'Sep 2024',
      end: 'Jan 2025',
      keyFact: 'Intern → Team Lead · team of 10',
      summary: 'Joined as an intern in September 2024 and was promoted to Team Lead from the second month.',
      highlights: ['Led a team of 10 people, coordinating and managing the team’s work.'],
      link: { label: 'Edubot Learning', href: 'https://learning.edubot.it.com' },
    },
  ],
  contact: {
    email: 'alisermanasov00@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/%D0%B0%D0%BB%D0%B8%D1%88%D0%B5%D1%80-%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D0%BE%D0%B2-79665032a/' },
      { label: 'GitHub', href: 'https://github.com/Alisher004' },
    ],
  },
};

export function hasContact(): boolean {
  return Boolean(profile.contact.email) || profile.contact.links.length > 0;
}
