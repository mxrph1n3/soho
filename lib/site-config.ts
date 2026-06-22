/**
 * Данные бизнеса SOHO Hookah Lounge — источник: https://soho37.orgs.biz
 */
export const siteConfig = {
  name: "SOHO Hookah Lounge",
  shortName: "SOHO Lounge",
  legalName: "SOHO Hookah Lounge",
  tagline: "Уютный lounge-бар с дружеской атмосферой",
  description:
    "SOHO Hookah Lounge в Вичуге — lounge-бар с дымными кальянами, чаем, кофе и сладостями. Три зала, PlayStation, караоке. Дружеская атмосфера для комфортного вечера с друзьями.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://soho37.orgs.biz",
  catalogUrl: "https://soho37.orgs.biz",
  locale: "ru_RU",
  language: "ru",
  city: "Вичуга",
  region: "Ивановская область",
  country: "RU",
  postalCode: "155331",
  streetAddress: "ул. Центральная, д. 6, 2 этаж",
  addressNote: "Центральное БГВ, напротив пожарной части",
  fullAddress: "155331, г. Вичуга, ул. Центральная, д. 6, 2 этаж",
  phones: [
    { display: "+7 (906) 618-49-85", tel: "+79066184985" },
    { display: "+7 (905) 109-60-34", tel: "+79051096034" },
  ],
  phone: "+79066184985",
  phoneDisplay: "+7 (906) 618-49-85",
  coordinates: {
    latitude: 57.2047,
    longitude: 41.9302,
  },
  priceRange: "₽₽",
  cuisine: ["Кальян", "Чай", "Кофе", "Коктейли", "Закуски"],
  amenities: [
    "3 зала для отдыха",
    "PlayStation 4 / PS5",
    "Караоке-зал",
    "Чай и кофе",
    "Сладости и закуски",
    "Аренда кальяна на дом",
  ],
  /** Преимущества — одна мысль на карточку, для секции «Почему мы» */
  benefits: [
    {
      title: "3 зала под любое настроение",
      description:
        "Уютный основной зал, игровая зона и караоке — выберите формат вечера под свою компанию.",
    },
    {
      title: "Кальяны от 550 ₽",
      description:
        "Дымные миксы, чай и кофе — без скрытых условий. Акции уточняйте у администратора.",
    },
    {
      title: "PlayStation и караоке",
      description:
        "Не только кальян: PS4/PS5 и караоке-зал для вечера с друзьями до глубокой ночи.",
    },
    {
      title: "Работаем с 18:00",
      description:
        "Пн–Чт до 02:00, Пт–Сб до 05:00 — удобно после работы и на выходных.",
    },
  ],
  hero: {
    offer: "Кальянная и lounge-бар в Вичуге",
    audience: "Для вечера с друзьями после работы",
    priceHook: "Кальяны от 550 ₽",
  },
  openingHours: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "18:00",
      closes: "02:00",
    },
    {
      dayOfWeek: ["Friday", "Saturday"],
      opens: "18:00",
      closes: "05:00",
    },
    {
      dayOfWeek: ["Sunday"],
      opens: "18:00",
      closes: "02:00",
    },
  ],
  openingHoursDisplay:
    "Пн–Чт: 18:00–02:00 · Пт–Сб: 18:00–05:00 · Вс: 18:00–02:00",
  openingHoursDetailed: [
    { days: "Пн – Чт", hours: "18:00 – 02:00" },
    { days: "Пт – Сб", hours: "18:00 – 05:00" },
    { days: "Вс", hours: "18:00 – 02:00" },
  ],
  social: {
    catalog: "https://soho37.orgs.biz",
  },
  aboutText:
    "«SOHO Hookah Lounge» — кальянная и lounge-bar в Вичуге на ул. Центральная, 6. Уютное место с дружеской атмосферой: дымные кальяны, сорта чая и кофе, сладости — с вечера до глубокой ночи. Три зала, PlayStation и караоке.",
  seo: {
    defaultTitle:
      "SOHO Hookah Lounge — кальянная в Вичуге | Кальяны от 550 ₽",
    defaultDescription:
      "Кальянная SOHO Hookah Lounge в Вичуге: ул. Центральная, 6. Кальяны от 550 ₽, 3 зала, PlayStation, караоке. Работаем с 18:00. Бронь: +7 (906) 618-49-85.",
    keywords: [
      "кальянная Вичуга",
      "кальянная в Вичуге",
      "где покурить кальян Вичуга",
      "лаунж бар Вичуга",
      "SOHO Hookah Lounge",
      "SOHO Lounge Вичуга",
      "кальян от 550 рублей",
      "кальянная ул Центральная",
      "кальянная рядом",
      "кальян на дом Вичуга",
      "hookah lounge Вичуга",
      "кальянная с чаем",
      "кальянная с караоке",
      "PlayStation lounge Вичуга",
      "бронирование кальянной",
    ],
  },
  keywords: [
    "кальянная",
    "лаунж бар",
    "кальян",
    "чай",
    "кофе",
    "отдых",
    "атмосферное место",
    "дымные кальяны",
    "кальянная Вичуга",
    "где покурить кальян",
    "лаунж",
    "вечер с друзьями",
    "кальянная рядом",
    "кальянная с чаем",
    "SOHO Hookah Lounge",
    "hookah lounge",
    "SOHO Вичуга",
    "кальян на дом Вичуга",
  ],
} as const;

/** Якоря секций одностраничного лендинга */
export const sections = {
  home: "home",
  about: "about",
  benefits: "benefits",
  gallery: "gallery",
  menu: "menu",
  contacts: "contacts",
} as const;

export type SectionId = (typeof sections)[keyof typeof sections];

export const sectionLinks = {
  home: `#${sections.home}`,
  about: `#${sections.about}`,
  benefits: `#${sections.benefits}`,
  gallery: `#${sections.gallery}`,
  menu: `#${sections.menu}`,
  contacts: `#${sections.contacts}`,
} as const;

export const navLinks = [
  { label: "О нас", href: sectionLinks.about, sectionId: sections.about },
  { label: "Почему мы", href: sectionLinks.benefits, sectionId: sections.benefits },
  { label: "Галерея", href: sectionLinks.gallery, sectionId: sections.gallery },
  { label: "Меню", href: sectionLinks.menu, sectionId: sections.menu },
  { label: "Контакты", href: sectionLinks.contacts, sectionId: sections.contacts },
] as const;

export const pageSeo = {
  home: {
    title: "SOHO Hookah Lounge — кальянная в Вичуге | Кальяны от 550 ₽",
    description:
      "Кальянная SOHO Hookah Lounge в Вичуге, ул. Центральная, 6. Кальяны от 550 ₽, чай, кофе, 3 зала, PlayStation и караоке. Работаем с 18:00. Звоните: +7 (906) 618-49-85.",
    path: "/",
  },
} as const;
