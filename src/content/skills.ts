// Skills (Job-ready V1): the single source for the Skills section.
// Levels are exactly as stated by the owner (2026-11-19); level names are translated in
// src/i18n/dictionaries.ts. To add a skill, add one object to the right group; to change a level, move it.
// `logo` uses an official brand logo (src/app/_components/brandIcons.ts, Simple Icons, CC0);
// concepts without a brand (DOM, REST API, …) use a neutral `icon` from src/app/_components/Icon.tsx.
import type { BrandName } from '@/app/_components/brandIcons';
import type { IconName } from '@/app/_components/Icon';
import type { Localized } from '@/i18n/config';

export type SkillLevel = 'advanced' | 'intermediate' | 'basic';

export type Skill = { name: string | Localized<string> } & ({ logo: BrandName } | { icon: IconName });

export type SkillGroup = {
  level: SkillLevel;
  skills: readonly Skill[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    level: 'advanced',
    skills: [
      { name: 'HTML5', logo: 'html5' },
      { name: { en: 'Semantic HTML', ru: 'Семантический HTML', ky: 'Семантикалык HTML' }, icon: 'tag' },
      { name: 'CSS', logo: 'css' },
      { name: 'CSS3', logo: 'css' },
      { name: 'Flexbox / Grid', icon: 'grid' },
      { name: { en: 'Responsive layout', ru: 'Адаптивная вёрстка', ky: 'Адаптивдүү верстка' }, icon: 'devices' },
      { name: { en: 'Cross-browser layout', ru: 'Кроссбраузерная вёрстка', ky: 'Кроссбраузердик верстка' }, icon: 'globe' }, // NEW
      { name: 'Bootstrap', logo: 'bootstrap' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'DOM', icon: 'tree' },
      { name: { en: 'Events', ru: 'События', ky: 'Окуялар (events)' }, icon: 'zap' },
      { name: { en: 'Modules', ru: 'Модули', ky: 'Модулдар' }, icon: 'box' },
      { name: 'REST API', icon: 'api' },
      { name: 'React', logo: 'react' },
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'Vercel', logo: 'vercel' },
      { name: 'Vite', icon: 'zap' }, // NEW
      { name: 'npm', icon: 'box' }, // NEW
    ],
  },
  {
    level: 'intermediate',
    skills: [
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'SCSS', logo: 'sass' },
      { name: 'Next.js', logo: 'nextdotjs' },
      { name: 'Vue.js', logo: 'vuedotjs' },
      { name: { en: 'Web programming', ru: 'Веб-программирование', ky: 'Веб-программалоо' }, icon: 'globe' },
      { name: 'Node.js', logo: 'nodedotjs' },
      { name: 'Firebase', logo: 'firebase' },
      { name: 'Supabase', logo: 'supabase' },
      { name: 'Redux', logo: 'redux' },
      { name: 'Redux Toolkit', logo: 'redux' }, // NEW
      { name: 'React Native', icon: 'devices' }, // NEW
      { name: 'Axios', icon: 'api' }, // NEW
      { name: 'Prisma', icon: 'box' }, // NEW
      { name: 'PostgreSQL', icon: 'box' }, // NEW
      { name: 'CI/CD', icon: 'zap' }, // NEW
      { name: 'Postman', icon: 'api' }, // NEW
    ],
  },
  {
    level: 'basic',
    skills: [
      { name: 'Python', logo: 'python' },
      { name: 'Docker', icon: 'box' }, // NEW
      { name: 'Nginx', icon: 'globe' }, // NEW
    ],
  },
];