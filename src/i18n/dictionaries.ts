// Interface text in all three languages (D-026). English is the reference shape: the `ru` and `ky`
// objects must have the same keys, so the type check fails if a translation is missing.
// Content (profile, projects, engineering, skills) is translated in src/content/*.
import type { Locale } from './config';

const en = {
  nav: {
    skip: 'Skip to content',
    primary: 'Primary',
    work: 'Work',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  sections: {
    introduction: 'Introduction',
    work: 'Selected work',
    engineering: 'Engineering',
    skills: 'Skills',
    experience: 'Experience',
    about: 'About',
    contact: 'Contact',
  },
  hero: { cta: 'View selected work' },
  projects: {
    title: 'Projects',
    all: 'All projects',
    project: 'Project',
    role: 'Role',
    stack: 'Stack',
    liveDemo: 'Live demo',
    github: 'GitHub',
    screenshots: 'Screenshots',
    screenshotPending: 'Project screenshot pending',
    caseStudy: 'case study',
    status: { active: 'Active product', inProgress: 'In progress', completed: 'Completed' },
    additionalTitle: 'Additional work',
    additionalIntro: 'Commissions, team projects and smaller websites.',
    kind: { commission: 'Commission', teamPractice: 'Team practice', collaboration: 'Collaboration' },
    unavailable: 'Deployment currently unavailable',
    visit: 'Visit site',
    visitUnavailable: 'Link (currently unavailable)',
    website: 'Website',
  },
  experience: { present: 'Present', teaching: 'Teaching', highlights: 'Key highlights' },
  skills: { advanced: 'Advanced', intermediate: 'Intermediate', basic: 'Basic' },
  footer: {
    nav: 'Footer',
    site: 'Site',
    projectLinks: 'Projects',
    contact: 'Contact',
    home: 'Home',
    projects: 'Projects',
    backToTop: 'Back to top',
    email: 'Email',
    external: 'opens the project site',
  },
  notFound: {
    label: '404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist.',
    back: 'Back to home',
  },
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export type Dictionary = typeof en;

const ru: Dictionary = {
  nav: {
    skip: 'Перейти к содержанию',
    primary: 'Основная навигация',
    work: 'Проекты',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    language: 'Язык',
  },
  sections: {
    introduction: 'Введение',
    work: 'Избранные проекты',
    engineering: 'Инженерия',
    skills: 'Навыки',
    experience: 'Опыт',
    about: 'Обо мне',
    contact: 'Контакты',
  },
  hero: { cta: 'Смотреть проекты' },
  projects: {
    title: 'Проекты',
    all: 'Все проекты',
    project: 'Проект',
    role: 'Роль',
    stack: 'Стек',
    liveDemo: 'Открыть сайт',
    github: 'GitHub',
    screenshots: 'Скриншоты',
    screenshotPending: 'Скриншот проекта готовится',
    caseStudy: '— кейс',
    status: { active: 'Действующий продукт', inProgress: 'В разработке', completed: 'Завершён' },
    additionalTitle: 'Дополнительные работы',
    additionalIntro: 'Заказы, командные проекты и небольшие сайты.',
    kind: { commission: 'Заказ', teamPractice: 'Командная практика', collaboration: 'Совместный проект' },
    unavailable: 'Сайт временно недоступен',
    visit: 'Открыть сайт',
    visitUnavailable: 'Ссылка (сейчас недоступна)',
    website: 'Сайт',
  },
  experience: { present: 'сейчас', teaching: 'Преподавание', highlights: 'Ключевые показатели' },
  skills: { advanced: 'Продвинутый уровень', intermediate: 'Средний уровень', basic: 'Базовый уровень' },
  footer: {
    nav: 'Карта сайта',
    site: 'Сайт',
    projectLinks: 'Проекты',
    contact: 'Контакты',
    home: 'Главная',
    projects: 'Проекты',
    backToTop: 'Наверх',
    email: 'Email',
    external: 'открывает сайт проекта',
  },
  notFound: {
    label: '404',
    title: 'Страница не найдена',
    text: 'Такой страницы не существует.',
    back: 'На главную',
  },
  months: ['янв.', 'февр.', 'март', 'апр.', 'май', 'июнь', 'июль', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
};

const ky: Dictionary = {
  nav: {
    skip: 'Мазмунга өтүү',
    primary: 'Негизги меню',
    work: 'Долбоорлор',
    openMenu: 'Менюну ачуу',
    closeMenu: 'Менюну жабуу',
    language: 'Тил',
  },
  sections: {
    introduction: 'Киришүү',
    work: 'Тандалган долбоорлор',
    engineering: 'Инженерия',
    skills: 'Көндүмдөр',
    experience: 'Тажрыйба',
    about: 'Мен жөнүндө',
    contact: 'Байланыш',
  },
  hero: { cta: 'Долбоорлорду көрүү' },
  projects: {
    title: 'Долбоорлор',
    all: 'Бардык долбоорлор',
    project: 'Долбоор',
    role: 'Ролум',
    stack: 'Стек',
    liveDemo: 'Сайтты ачуу',
    github: 'GitHub',
    screenshots: 'Скриншоттор',
    screenshotPending: 'Долбоордун скриншоту даярдалууда',
    caseStudy: '— кейс',
    status: { active: 'Иштеп жаткан продукт', inProgress: 'Иштелип жатат', completed: 'Аяктаган' },
    additionalTitle: 'Кошумча иштер',
    additionalIntro: 'Заказдар, командалык долбоорлор жана чакан сайттар.',
    kind: { commission: 'Заказ', teamPractice: 'Командалык практика', collaboration: 'Биргелешкен долбоор' },
    unavailable: 'Сайт убактылуу жеткиликсиз',
    visit: 'Сайтты ачуу',
    visitUnavailable: 'Шилтеме (азыр жеткиликсиз)',
    website: 'Сайт',
  },
  experience: { present: 'азыр', teaching: 'Окутуу', highlights: 'Негизги көрсөткүчтөр' },
  skills: { advanced: 'Жогорку деңгээл', intermediate: 'Орто деңгээл', basic: 'Негизги деңгээл' },
  footer: {
    nav: 'Сайттын картасы',
    site: 'Сайт',
    projectLinks: 'Долбоорлор',
    contact: 'Байланыш',
    home: 'Башкы бет',
    projects: 'Долбоорлор',
    backToTop: 'Жогору',
    email: 'Email',
    external: 'долбоордун сайтын ачат',
  },
  notFound: {
    label: '404',
    title: 'Барак табылган жок',
    text: 'Сиз издеген барак жок.',
    back: 'Башкы бетке кайтуу',
  },
  months: ['янв.', 'фев.', 'март', 'апр.', 'май', 'июнь', 'июль', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
};

const dictionaries: Record<Locale, Dictionary> = { en, ru, ky };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// "2024-09" -> "Sep 2024" / "сент. 2024"
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-');
  return `${dictionaries[locale].months[Number(month) - 1]} ${year}`;
}
