// Engineering notes (Job-ready V1, Phase 07 scope): short explanations of real technical work, in all
// three languages (D-026). Each statement is owner-supplied (2026-11-19) or confirmed by a public check; no
// source code of these projects was available, so no architecture, security or performance claims are made.
// An empty list hides the Engineering section and its navigation link.
import type { Localized } from '@/i18n/config';

export type EngineeringNote = {
  id: string;
  title: Localized<string>;
  summary: Localized<string>;
  projectSlug?: string; // linked only when that project is published
};

export const engineeringNotes: readonly EngineeringNote[] = [
  {
    id: 'codebilim-end-to-end',
    title: {
      en: 'Owning a product from code to public release',
      ru: 'Продукт от кода до публичного запуска',
      ky: 'Продуктту коддон баштап коомчулукка чыгарганга чейин жеткирүү',
    },
    summary: {
      en: 'On CodeBilim I built the React frontend and the backend myself, then bought and connected the domain and set the site up for Google indexing, so the product runs publicly at codebilim.com.',
      ru: 'В CodeBilim я сам сделал фронтенд на React и бэкенд, затем купил и подключил домен и настроил сайт для индексации в Google — продукт публично работает на codebilim.com.',
      ky: 'CodeBilim’де React’теги frontend’ди жана backend’ди өзүм жаздым, андан кийин доменди сатып алып туташтырдым жана сайтты Google индексациясына ылайыкташтырдым — продукт codebilim.com дарегинде коомчулукка иштейт.',
    },
    projectSlug: 'codebilim',
  },
  {
    id: 'adbook-frontend-to-full-stack',
    title: {
      en: 'Growing from frontend to full-stack ownership',
      ru: 'От фронтенда к full-stack ответственности',
      ky: 'Frontend’ден full-stack жоопкерчиликке',
    },
    summary: {
      en: 'AdBook started with me building the Next.js frontend alone. As the project grew, I took over the backend as well, and I now lead development on both sides.',
      ru: 'AdBook начинался с того, что я в одиночку писал фронтенд на Next.js. По мере роста проекта я взял на себя и бэкенд и теперь веду разработку обеих частей.',
      ky: 'AdBook Next.js’теги frontend’ди жалгыз жазуудан башталган. Долбоор өскөн сайын backend’ди да өзүмө алдым, азыр эки тараптын тең иштеп чыгуусун жетектейм.',
    },
    projectSlug: 'adbook',
  },
];
