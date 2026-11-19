// Project content model (Phase 06; Job-ready V1; D-022, D-024, D-026).
// Only verified or owner-supplied content is published; every text is written in all three languages.
// Images: put files in public/images/projects/<slug>/ and reference them from the site root, e.g.
// image: '/images/projects/my-project/cover.webp'. See RELEASE_CHECKLIST.md ("Projects").
import type { Locale, Localized } from '@/i18n/config';

export type ProjectImage = {
  src: string; // e.g. /images/projects/<slug>/01.webp
  alt: Localized<string>;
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
  imageAlt: Localized<string>;
  imageWidth: number;
  imageHeight: number;
};

export type ProjectSection = {
  id: string;
  title: Localized<string>;
  paragraphs: Localized<readonly string[]>;
};

export type ProjectStatus = 'active' | 'inProgress' | 'completed'; // labels in src/i18n/dictionaries.ts

export type Project = (WithoutPreviewImage | WithPreviewImage) & {
  slug: string;
  title: string; // product names are not translated
  published: boolean;
  featured: boolean;
  status?: ProjectStatus;
  role?: Localized<string>;
  stack?: readonly string[]; // only technologies confirmed by the owner or by evidence
  summary?: Localized<string>;
  gallery?: readonly ProjectImage[];
  liveUrl?: string;
  liveLabel?: Localized<string>; // link text for `liveUrl`; defaults to "Live demo"
  githubUrl?: string;
  sections?: readonly ProjectSection[];
};

// Additional work (D-027, D-028): every item is shown as a card of the same design, never as a case study.
// kind: commission = built to order; teamPractice = learning/practice project in a team;
// collaboration = shared project with a partner. Labels are in src/i18n/dictionaries.ts.
export type AdditionalWorkKind = 'commission' | 'teamPractice' | 'collaboration';

export type AdditionalWork = {
  title: string;
  url?: string;
  note?: string;
  description?: Localized<string>;
  role?: Localized<string>;
  kind?: AdditionalWorkKind;
  stack?: readonly string[]; // only technologies confirmed by the owner or by evidence
  unavailable?: boolean; // the site does not currently respond; the link stays, marked unavailable
};

// Content below is owner-supplied (2026-11-19; D-024). Covers are the owner's screenshots (D-027).
export const projects: readonly Project[] = [
  {
    slug: 'codebilim',
    title: 'CodeBilim',
    published: true,
    featured: true,
    status: 'active',
    role: {
      en: 'Independent — product, frontend and backend',
      ru: 'Самостоятельно — продукт, фронтенд и бэкенд',
      ky: 'Өз алдымча — продукт, frontend жана backend',
    },
    stack: ['React'],
    summary: {
      en: 'An IT education platform with courses in Kyrgyz and Russian, created and developed independently and live on its own domain.',
      ru: 'Образовательная IT-платформа с курсами на кыргызском и русском языках, которую я создал и развиваю самостоятельно; работает на собственном домене.',
      ky: 'Кыргыз жана орус тилдериндеги курстары бар IT билим берүү платформасы. Аны өзүм түзүп, өнүктүрүп келем, ал өзүнүн доменинде иштейт.',
    },
    liveUrl: 'https://codebilim.com',
    liveLabel: { en: 'codebilim.com', ru: 'codebilim.com', ky: 'codebilim.com' },
    // Owner's screenshot, browser frame cropped (D-027); original kept in assets/originals/codebilim.png.
    image: '/images/projects/codebilim/cover.webp',
    imageAlt: {
      en: 'CodeBilim home page: "IT courses in Kyrgyz and Russian" with a code editor illustration',
      ru: 'Главная страница CodeBilim: «IT-курсы на кыргызском и русском» и иллюстрация редактора кода',
      ky: 'CodeBilim башкы барагы: «IT-курсы на кыргызском и русском» аталышы жана код редакторунун сүрөтү',
    },
    imageWidth: 1600,
    imageHeight: 726,
    sections: [
      {
        id: 'overview',
        title: { en: 'Overview', ru: 'Обзор', ky: 'Сереп' },
        paragraphs: {
          en: [
            'CodeBilim is an IT education platform intended to cover several programming directions. Current course directions include programming fundamentals, frontend, Python, Django and databases.',
            'Courses are mainly in Kyrgyz and Russian. The platform offers free lessons and free courses alongside paid learning content.',
          ],
          ru: [
            'CodeBilim — образовательная IT-платформа, рассчитанная на несколько направлений программирования. Сейчас на ней есть курсы по основам программирования, фронтенду, Python, Django и базам данных.',
            'Курсы в основном на кыргызском и русском языках. Помимо платных учебных материалов, на платформе есть бесплатные уроки и курсы.',
          ],
          ky: [
            'CodeBilim — программалоонун бир нече багытын камтууга арналган IT билим берүү платформасы. Азыркы багыттары: программалоонун негиздери, frontend, Python, Django жана маалымат базалары.',
            'Курстар негизинен кыргыз жана орус тилдеринде. Платформада акылуу окуу материалдары менен катар акысыз сабактар жана курстар да бар.',
          ],
        },
      },
      {
        id: 'role',
        title: { en: 'My role', ru: 'Моя роль', ky: 'Менин ролум' },
        paragraphs: {
          en: [
            'I created the product on my own: I developed the frontend in React and also built the backend.',
            'I bought and connected the domain and set the site up for Google indexing, so the platform is publicly available at codebilim.com.',
          ],
          ru: [
            'Я создал продукт самостоятельно: разработал фронтенд на React и сам написал бэкенд.',
            'Я купил и подключил домен и настроил сайт для индексации в Google, поэтому платформа публично доступна на codebilim.com.',
          ],
          ky: [
            'Продуктту өз алдымча түздүм: frontend бөлүгүн React менен иштеп чыгып, backend бөлүгүн да өзүм жаздым.',
            'Доменди сатып алып, туташтырдым жана сайтты Google индексациясына ылайыкташтырдым, ошондуктан платформа codebilim.com дарегинде баарына жеткиликтүү.',
          ],
        },
      },
      {
        id: 'status',
        title: { en: 'Status', ru: 'Статус', ky: 'Абалы' },
        paragraphs: {
          en: ['The platform is live and evolving. More courses and directions are planned.'],
          ru: ['Платформа работает и развивается. Планируются новые курсы и направления.'],
          ky: ['Платформа иштеп, өнүгүп жатат. Жаңы курстар жана багыттар пландалууда.'],
        },
      },
    ],
  },
  {
    slug: 'adbook',
    title: 'AdBook',
    published: true,
    featured: true,
    status: 'inProgress',
    role: {
      en: 'Frontend, now frontend and backend',
      ru: 'Фронтенд, сейчас — фронтенд и бэкенд',
      ky: 'Frontend, азыр — frontend жана backend',
    },
    stack: ['Next.js'],
    summary: {
      en: 'A social network for book lovers, built with Next.js. In development and not yet released to production.',
      ru: 'Социальная сеть для любителей книг на Next.js. В разработке, ещё не выпущена в продакшн.',
      ky: 'Next.js менен түзүлгөн китеп сүйүүчүлөр үчүн социалдык тармак. Иштелип жатат, продакшнга азырынча чыга элек.',
    },
    liveUrl: 'https://adbook-mu.vercel.app',
    // TEMPORARY cover (D-027): the sign-in page, until the owner supplies a product screenshot.
    // Owner's screenshot, browser frame cropped; original kept in assets/originals/adbook.png.
    image: '/images/projects/adbook/cover.webp',
    imageAlt: {
      en: 'AdBook sign-in page: "A world of books in one place"',
      ru: 'Страница входа AdBook: «Мир книг в одном месте»',
      ky: 'AdBook кирүү барагы: «Мир книг в одном месте» (китептер дүйнөсү бир жерде)',
    },
    imageWidth: 1600,
    imageHeight: 726,
    liveLabel: {
      en: 'Preview (sign-in required)',
      ru: 'Превью (нужен вход)',
      ky: 'Превью (кирүү талап кылынат)',
    },
    sections: [
      {
        id: 'overview',
        title: { en: 'Overview', ru: 'Обзор', ky: 'Сереп' },
        paragraphs: {
          en: ['AdBook is a large social network project for book lovers, built with Next.js.'],
          ru: ['AdBook — крупный проект социальной сети для любителей книг на Next.js.'],
          ky: ['AdBook — Next.js менен түзүлүп жаткан, китеп сүйүүчүлөр үчүн ири социалдык тармак долбоору.'],
        },
      },
      {
        id: 'role',
        title: { en: 'My role', ru: 'Моя роль', ky: 'Менин ролум' },
        paragraphs: {
          en: ['I first developed the frontend on my own. I now lead both the frontend and the backend development.'],
          ru: ['Сначала я самостоятельно разработал фронтенд. Сейчас я веду разработку и фронтенда, и бэкенда.'],
          ky: ['Адегенде frontend бөлүгүн өз алдымча иштеп чыктым. Азыр frontend менен backend иштеп чыгууну экөөнү тең жетектейм.'],
        },
      },
      {
        id: 'status',
        title: { en: 'Status', ru: 'Статус', ky: 'Абалы' },
        paragraphs: {
          en: ['The project is close to completion but has not been released to production yet.'],
          ru: ['Проект близок к завершению, но ещё не выпущен в продакшн.'],
          ky: ['Долбоор бүтүүгө жакын, бирок продакшнга азырынча чыга элек.'],
        },
      },
    ],
  },
];

// Test Okurmen is linked from the Okurmen IT Academy experience entry instead of being repeated here.
// bahatactical.com did not resolve (no DNS record) on 2026-11-19; it is linked at the owner's request.
// Bilim Ordo, Online Shop and anonymous.org: owner-stated roles (2026-11-19, D-027). Stacks only from
// evidence: Bilim Ordo's page meta names Create React App; Online Shop's page title is "Vite + React + TS"
// and the owner states TypeScript. anonymous.org's stack and product description were not supplied.
export const additionalWork: readonly AdditionalWork[] = [
  {
    title: 'Bilim Ordo',
    url: 'https://okurmenpro.github.io/bilim-ordo-frontend/',
    kind: 'commission',
    description: {
      en: 'Frontend for an online course platform: a course catalogue with categories, plus sign-in and registration screens.',
      ru: 'Фронтенд онлайн-платформы курсов: каталог курсов с категориями, экраны входа и регистрации.',
      ky: 'Онлайн-курстар платформасынын frontend бөлүгү: категориялары бар курстар каталогу, кирүү жана катталуу барактары.',
    },
    role: {
      en: 'Frontend Developer in a team of four; we built the frontend together. No backend was used.',
      ru: 'Frontend-разработчик в команде из четырёх человек; фронтенд мы делали вместе. Бэкенд не использовался.',
      ky: 'Төрт кишилик командада Frontend-иштеп чыгуучу; frontend бөлүгүн бирге жасадык. Backend колдонулган эмес.',
    },
    stack: ['React', 'Create React App'],
  },
  {
    title: 'Online Shop',
    url: 'https://online-shop-beta-ecru.vercel.app',
    kind: 'teamPractice',
    description: {
      en: 'A TypeScript practice project: an online shop with a product catalogue, a cart, and sign-in and registration.',
      ru: 'Учебный проект для практики TypeScript: интернет-магазин с каталогом товаров, корзиной, входом и регистрацией.',
      ky: 'TypeScript боюнча практикалык долбоор: товарлар каталогу, себет, кирүү жана катталуу бар онлайн-дүкөн.',
    },
    role: {
      en: 'Frontend, together with one other frontend developer',
      ru: 'Фронтенд, вместе с ещё одним frontend-разработчиком',
      ky: 'Frontend, дагы бир frontend-иштеп чыгуучу менен бирге',
    },
    stack: ['React', 'TypeScript', 'Vite'],
  },
  {
    title: 'anonymous.org',
    url: 'https://anonymous.org',
    kind: 'collaboration',
    description: {
      en: 'A web project built by two people and deployed earlier. The server is currently offline.',
      ru: 'Веб-проект, сделанный вдвоём; ранее был развёрнут на сервере. Сейчас сервер отключён.',
      ky: 'Эки киши жасаган веб-долбоор, мурда серверге жайгаштырылган. Азыр сервер өчүк.',
    },
    role: {
      en: 'Frontend; the backend was built by my partner',
      ru: 'Фронтенд; бэкенд делал мой партнёр',
      ky: 'Frontend; backend бөлүгүн өнөктөшүм жасаган',
    },
    unavailable: true,
  },
  // Tour, Lovio, Bahatactical: commissions built by the owner alone, all with Firebase (owner, 2026-11-19).
  // Descriptions only from what each site shows (checked 2026-11-19). Tour's page title is "Vite + React".
  {
    title: 'Tour',
    url: 'https://tour-three-phi.vercel.app',
    kind: 'commission',
    description: {
      en: 'A travel agency website: tour search by departure city, destination and dates, hot-tour offers and a request button.',
      ru: 'Сайт турагентства: подбор тура по городу вылета, направлению и датам, горящие туры и кнопка заявки.',
      ky: 'Туристтик агенттиктин сайты: учуп чыгуучу шаар, багыт жана даталар боюнча тур тандоо, ысык турлар жана өтүнмө баскычы.',
    },
    role: { en: 'Built on my own', ru: 'Сделал самостоятельно', ky: 'Өзүм жасадым' },
    stack: ['React', 'Vite', 'Firebase'],
  },
  {
    title: 'Lovio',
    url: 'https://lovio-azure.vercel.app',
    kind: 'commission',
    description: {
      en: 'An interactive greeting page: a personal message for the recipient that opens step by step.',
      ru: 'Интерактивная страница-поздравление: личное послание для получателя, которое открывается шаг за шагом.',
      ky: 'Интерактивдүү куттуктоо барагы: алуучуга арналган жеке кат кадам сайын ачылат.',
    },
    role: { en: 'Built on my own', ru: 'Сделал самостоятельно', ky: 'Өзүм жасадым' },
    stack: ['Firebase'],
  },
  // No DNS record again on 2026-11-19 (Phase 2 re-check), so it is marked unavailable (D-028). Its content
  // could not be viewed, so the description states only what the owner supplied.
  {
    title: 'Bahatactical',
    url: 'https://bahatactical.com',
    kind: 'commission',
    description: {
      en: 'A website built to order with Firebase.',
      ru: 'Сайт, сделанный на заказ с использованием Firebase.',
      ky: 'Firebase колдонуп, заказ боюнча жасалган сайт.',
    },
    role: { en: 'Built on my own', ru: 'Сделал самостоятельно', ky: 'Өзүм жасадым' },
    stack: ['Firebase'],
    unavailable: true,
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

export function projectPath(locale: Locale, slug: string): string {
  return `/${locale}/projects/${slug}`;
}
