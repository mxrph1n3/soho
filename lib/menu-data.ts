/**
 * Меню и цены — источник: https://soho37.orgs.biz
 * Акции и спецпредложения могут меняться — уточняйте у администратора.
 */

export type MenuItem = {
  name: string;
  price: number;
  priceLabel?: string;
  description?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  description: string;
  items: MenuItem[];
};

export const featuredOffers = [
  {
    name: "Кальян",
    price: 550,
    description: "Актуальная цена кальяна — уточняйте акции на баре",
  },
  {
    name: "Скидка 100 ₽ на кальяны",
    priceLabel: "акция",
    description:
      "Пн–Чт, последние 2 часа работы до закрытия — скидка 100 ₽ на все кальяны",
  },
  {
    name: "10% скидка за билет в кино",
    priceLabel: "акция",
    description:
      "Покажите билет с сеанса фильма этого же дня — скидка 10% (совместно с Кинотеатром Вичуга)",
  },
] as const;

export const menuSections: MenuSection[] = [
  {
    id: "hookah",
    title: "Кальяны и табак",
    description:
      "Дымные кальяны на премиальных табаках. Широкий выбор миксов и брендов — от классики до авторских линеек.",
    items: [
      {
        name: "Кальян",
        price: 550,
        description: "Базовая цена — актуальные акции уточняйте на баре",
      },
      {
        name: "Кальян на заказ",
        price: 1000,
        priceLabel: "от",
        description: "Любая модель кальяна — цена договорная",
      },
      {
        name: "Аренда кальяна на дом",
        price: 350,
        description: "Круглосуточно, 24/7 в Вичуге",
      },
      {
        name: "MUSTHAVE",
        price: 180,
        description: "Вкусный, дымный, в меру крепкий табак из Погара",
      },
      {
        name: "Al Fakher (Альфакер)",
        price: 140,
        description: "Классический табак с густым дымом",
      },
      {
        name: "Adalya (Адалия)",
        price: 150,
        description: "Мелкая нарезка, средняя пропитка сиропом",
      },
      {
        name: "Serbetli (Щербетли)",
        price: 150,
        description: "Натуральное сырьё, не горчит при курении",
      },
      {
        name: "BRUSKO",
        price: 160,
        description: "Бестабачная смесь на основе волокон суданской розы",
      },
      {
        name: "DARKSIDE SHOT",
        price: 230,
        description: "20 уникальных миксов, 1 пачка — на 2 забивки",
      },
      {
        name: "DUFT All-in",
        price: 250,
        description: "Линейка ALL-IN от Duft — 5 новых вкусов",
      },
      {
        name: "Шпаковского",
        price: 220,
        description: "Готовые сочетания вкусов, 40 г, средняя крепость",
      },
    ],
  },
  {
    id: "accessories",
    title: "Аксессуары для кальяна",
    description:
      "Колбы, чаши, кalaуды и комплектующие — на выбор любой формы и цвета.",
    items: [
      {
        name: "Колбы для кальяна",
        price: 950,
        description: "Любая форма и цвет, доставка комплектующих",
      },
      {
        name: "Kalaud ALPHA",
        price: 300,
        description: "Современная замена фольги с регулировкой отверстий",
      },
      {
        name: "Силиконовая чаша HC-29",
        price: 350,
        description: "Идеальная теплопроводность силикона",
      },
      {
        name: "Upgrade Form (Малая)",
        price: 450,
        description: "Все виды и формы чашек — под заказ и в наличии",
      },
      {
        name: "Колпак",
        price: 450,
        description: "Защита кальяна и сохранение жара",
      },
    ],
  },
  {
    id: "vape",
    title: "Электронные сигареты",
    description:
      "Одноразовые электронные испарители — широкий выбор вкусов и крепости.",
    items: [
      {
        name: "IZI",
        price: 450,
        description: "550 затяжек, 20+ вкусов",
      },
      {
        name: "MASSKING 2.0",
        price: 380,
        description: "600 затяжек, 15+ вкусов, крепость 5%",
      },
      {
        name: "HQD-ULTRA STICK",
        price: 450,
        description: "450 затяжек, металлический корпус, 25+ вкусов",
      },
      {
        name: "HQD-ROSEY",
        price: 420,
        description: "400 затяжек, 30+ вкусов, крепость 5%",
      },
      {
        name: "HQD Maxim",
        price: 390,
        description: "400 затяжек, металлический корпус, крепость 2%",
      },
      {
        name: "Crash R2",
        price: 550,
        description: "800 затяжек, 50 мг/мл, светится в темноте",
      },
    ],
  },
  {
    id: "entertainment",
    title: "Развлечения и услуги",
    description:
      "PlayStation, караоке и специальные предложения для гостей.",
    items: [
      {
        name: "Игра в PS4",
        price: 120,
        description:
          "2 приставки: FIFA, NHL, UFC, Mortal Kombat, GTA 5, NBA и др.",
      },
      {
        name: "Караоке-зал",
        priceLabel: "по запросу",
        price: 0,
        description:
          "Большой зал для праздников — оплата только при использовании караоке",
      },
    ],
  },
  {
    id: "food",
    title: "Напитки, чай, кофе и закуски",
    description:
      "Отличные сорта чая и кофе, сладости и горячие закуски в меню lounge-бара.",
    items: [
      {
        name: "Чай и кофе",
        priceLabel: "в ассортименте",
        price: 0,
        description: "Широкий выбор сортов — уточняйте на баре",
      },
      {
        name: "Сладости",
        priceLabel: "в ассортименте",
        price: 0,
        description: "Дополнение к вечеру с кальяном",
      },
      {
        name: "Королевские креветки в кляре",
        priceLabel: "новинка",
        price: 0,
        description: "Горячая закуска — наличие уточняйте",
      },
      {
        name: "Куриные крылышки",
        priceLabel: "новинка",
        price: 0,
        description: "Горячая закуска — наличие уточняйте",
      },
    ],
  },
];

export function formatPrice(price: number, priceLabel?: string): string {
  if (priceLabel && price === 0) return priceLabel;
  if (priceLabel === "от") return `от ${price.toLocaleString("ru-RU")} ₽`;
  if (priceLabel === "акция") return "акция";
  if (priceLabel) return priceLabel;
  return `${price.toLocaleString("ru-RU")} ₽`;
}
