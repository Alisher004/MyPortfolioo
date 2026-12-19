// Owner profile (Job-ready V1): the single source for personal content, in all three languages
// (D-026). Only owner-supplied facts belong here; translations must not change facts, dates or numbers.
// An empty `about`, `experience` or `contact` hides its section and its navigation link.
import type { IconName } from '@/app/_components/Icon';
import type { Localized } from '@/i18n/config';

export type ContactLink = {
  label: string; // brand names are not translated, e.g. "GitHub", "LinkedIn"
  href: string; // public URL supplied by the owner
  icon?: IconName;
};

export type ExperienceEntry = {
  organization: string;
  role: Localized<string>;
  start: string; // "YYYY-MM"; shown with localized month names
  end?: string; // "YYYY-MM"; omit for a current role
  keyFact?: Localized<string>; // one short, owner-supplied fact shown with emphasis
  summary?: Localized<string>;
  highlights?: Localized<readonly string[]>;
  link?: ContactLink; // related public site
};

// Key highlights beside the experience list (D-028): owner-supplied facts only, no new claims.
// A plain string value is a number ("10", "180+"); a localized value is a short text.
export type KeyHighlight = {
  value: string | Localized<string>;
  label: Localized<string>;
};

export type Profile = {
  name: string;
  role: Localized<string>;
  headline: Localized<readonly string[]>;
  introduction: Localized<string>;
  about: Localized<readonly string[]>; // paragraphs
  teaching?: Localized<string>; // shown with Experience (not a technical skill)
  experience: readonly ExperienceEntry[];
  keyHighlights?: readonly KeyHighlight[];
  contact: {
    email?: string;
    links: readonly ContactLink[];
  };
};

// Owner-supplied copy (CONTENT_FACTS.md, D-019, D-024). React and Next.js are shown in Skills, so the role
// is not repeated with them (owner, 2026-11-19).
export const profile: Profile = {
  name: 'Alisher',
  role: {
    en: 'Full-Stack Developer',
    ru: 'Full-Stack-разработчик',
    ky: 'Full-Stack иштеп чыгуучу',
  },
  headline: {
    en: ['I build web products —', 'from idea to launch.'],
    ru: ['Разрабатываю веб-продукты —', 'от идеи до запуска.'],
    ky: ['Веб-продуктуларды идеядан баштап', 'ишке киргизүүгө чейин иштеп чыгам.'],
  },
  introduction: {
    en: 'Full-Stack developer focused on building meaningful digital products through thoughtful engineering, clean architecture, and purposeful design.',
    ru: 'Full-Stack-разработчик, создающий осмысленные цифровые продукты: продуманная инженерия, чистая архитектура и целесообразный дизайн.',
    ky: 'Ойлонулган инженерия, таза архитектура жана максаттуу дизайн аркылуу маанилүү санариптик продуктуларды түзгөн Full-Stack иштеп чыгуучумун.',
  },
  about: {
    en: [
      'I am a Full-Stack developer working with React, Next.js and modern backend technologies. I build my own products end to end: CodeBilim, an IT education platform that I created and run on both the frontend and backend, and AdBook, a social network for book lovers that is close to completion.',
      'I have also led a team: at Edubot I joined as an intern and became Team Lead from the second month, coordinating a team of ten. I have also taught frontend development to more than 180 students and taught React Native.',
      'I am looking for a Full-Stack Developer role where I can keep growing toward senior-level engineering.',
    ],
    ru: [
      'Я Full-Stack-разработчик, работаю с React, Next.js и современными backend-технологиями. Свои продукты делаю от начала до конца: CodeBilim — образовательную IT-платформу, которую я создал и веду самостоятельно как frontend, так и backend, — и AdBook, социальную сеть для любителей книг, которая близка к завершению.',
      'У меня есть опыт руководства командой: в Edubot я пришёл стажёром и со второго месяца стал тимлидом, координируя команду из десяти человек. Также я обучил более 180 студентов frontend-разработке и преподавал React Native.',
      'Ищу позицию Full-Stack-разработчика, где смогу расти до уровня senior-инженера.',
    ],
    ky: [
      'Мен React, Next.js жана заманбап backend технологиялары менен иштеген Full-Stack иштеп чыгуучумун. Өз продуктуларымды башынан аягына чейин түзөм: CodeBilim — өзүм негиздеген жана frontend менен backend бөлүктөрүн жүргүзгөн IT билим берүү платформасы, ал эми AdBook — китеп сүйүүчүлөр үчүн социалдык тармак, аны бүтүрүүгө аз калды.',
      'Команданы жетектөө тажрыйбам да бар: Edubot’ко стажёр болуп келип, экинчи айдан баштап он кишиден турган команданын тимлиди болдум. Ошондой эле 180ден ашык студентке frontend иштеп чыгууну жана React Native үйрөттүм.',
      'Senior деңгээлдеги инженерге чейин өсө ала турган Full-Stack Developer кызматын издеп жатам.',
    ],
  },
  teaching: {
    en: 'Frontend Development & React Native Instructor',
    ru: 'Преподаватель Frontend-разработки и React Native',
    ky: 'Frontend иштеп чыгуу жана React Native боюнча окутуучу',
  },
  experience: [
    {
      organization: 'IT-Adis',
      role: {
        en: 'React Native Instructor',
        ru: 'Преподаватель React Native',
        ky: 'React Native окутуучусу',
      },
      start: '2026-08',
      end: '2026-11',
    },
    {
      organization: 'Okurmen IT Academy',
      role: {
        en: 'Frontend Development Instructor',
        ru: 'Преподаватель Frontend-разработки',
        ky: 'Frontend иштеп чыгуу боюнча окутуучу',
      },
      start: '2025-01',
      end: '2026-08',
      keyFact: {
        en: '180+ students taught',
        ru: 'Обучил 180+ студентов',
        ky: '180+ студент окутулду',
      },
      highlights: {
        en: ['Some of my former students have since found IT jobs or freelance work.'],
        ru: ['Некоторые мои бывшие студенты уже нашли работу в IT или фриланс-заказы.'],
        ky: ['Мурдагы студенттеримдин айрымдары IT тармагында жумуш же фриланс заказдарын тапты.'],
      },
      link: { label: 'Test Okurmen', href: 'https://test-okurmen.vercel.app' },
    },
    {
      organization: 'Edubot',
      role: { en: 'Team Lead', ru: 'Тимлид', ky: 'Тимлид' },
      start: '2024-09',
      end: '2025-01',
      keyFact: {
        en: 'Intern → Team Lead · team of 10',
        ru: 'Стажёр → тимлид · команда из 10 человек',
        ky: 'Стажёр → тимлид · 10 кишилик команда',
      },
      summary: {
        en: 'Joined as an intern in September 2024 and was promoted to Team Lead from the second month.',
        ru: 'Пришёл стажёром в сентябре 2024 года и со второго месяца стал тимлидом.',
        ky: '2024-жылдын сентябрында стажёр болуп келип, экинчи айдан баштап тимлид болдум.',
      },
      highlights: {
        en: ['Led a team of 10 people, coordinating and managing the team’s work.'],
        ru: ['Руководил командой из 10 человек, координировал и организовывал её работу.'],
        ky: ['10 кишилик команданы жетектеп, анын ишин координациялап, уюштурдум.'],
      },
      link: { label: 'Edubot Learning', href: 'https://learning.edubot.it.com' },
    },
  ],
  // Same facts as the experience entries above (owner, 2026-11-19), shown as a compact block.
  keyHighlights: [
    {
      value: '10',
      label: {
        en: 'people in the team I led as Team Lead at Edubot',
        ru: 'человек в команде, которой я руководил как тимлид в Edubot',
        ky: 'кишилик команданы Edubot\'то тимлид катары жетектедим',
      },
    },
    {
      value: '180+',
      label: {
        en: 'students taught at Okurmen IT Academy',
        ru: 'студентов обучил в Okurmen IT Academy',
        ky: 'студентти Okurmen IT Academy\'де окуттум',
      },
    },
    {
      value: {
        en: 'Frontend & React Native',
        ru: 'Frontend и React Native',
        ky: 'Frontend жана React Native',
      },
      label: {
        en: 'Instructor at Okurmen IT Academy and IT-Adis',
        ru: 'Преподаватель в Okurmen IT Academy и IT-Adis',
        ky: 'Okurmen IT Academy жана IT-Adis\'те окутуучу',
      },
    },
  ],
  contact: {
    email: 'alisermanasov00@gmail.com',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/%D0%B0%D0%BB%D0%B8%D1%88%D0%B5%D1%80-%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D0%BE%D0%B2-79665032a/',
        icon: 'linkedin',
      },
      { label: 'GitHub', href: 'https://github.com/Alisher004', icon: 'github' },
    ],
  },
};

export function hasContact(): boolean {
  return Boolean(profile.contact.email) || profile.contact.links.length > 0;
}
