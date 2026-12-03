// Тарифы кэшбэк-гайда на /calculator (блок «Оформите доступ»).
// Карточки и разметка цены для поисковиков берут числа отсюда.

export type CalculatorTariff = {
  title: string;
  /** цена в рублях */
  price: number;
  /** зачёркнутая цена в рублях */
  oldPrice: number;
  per: string | null;
  note: string;
  bullets: string[];
  renewNote: string;
  cta: string;
  featured: boolean;
  badge?: string;
  widgetId: number;
  scriptHash: string;
};

export const calculatorTariffs: CalculatorTariff[] = [
  {
    title: "Месяц",
    oldPrice: 1000,
    price: 490,
    per: null,
    note: "Чтобы проверить гайд на своих расходах и понять, насколько вам подходит формат.",
    bullets: ["Доступ на 30 дней", "Основной выпуск месяца", "Спецвыпуски и архив на период доступа."],
    renewNote: "После окончания акции стоимость продления – 1000 ₽/мес.",
    cta: "Оформить доступ",
    featured: false,
    widgetId: 1621375,
    scriptHash: "2f41da3e5af8ff88280570e177ab427e35ce06a6",
  },
  {
    title: "Квартал",
    oldPrice: 2490,
    price: 1990,
    per: "Экономия 500 ₽ (20%)",
    note: "Три обновления подряд: удобно спокойно внедрить подход и не принимать решение каждый месяц.",
    bullets: ["Доступ на 3 месяца", "3 ежемесячных выпуска", "Спецвыпуски и архив на период доступа."],
    renewNote: "",
    cta: "Оформить доступ",
    featured: false,
    widgetId: 1621378,
    scriptHash: "cf181ba313b7d0d0d9bd33a3bb9846f932e37d24",
  },
  {
    title: "Год",
    oldPrice: 11490,
    price: 5990,
    per: "Экономия 5500 ₽ (48%)",
    note: "Для тех, кто хочет весь год получать обновления без ежемесячного продления.",
    bullets: ["Доступ на 12 месяцев", "12 ежемесячных выпусков", "Все спецвыпуски и архив на период доступа."],
    renewNote: "",
    cta: "Оформить доступ",
    featured: true,
    badge: "Двойная выгода",
    widgetId: 1621380,
    scriptHash: "26ca5b0f38d10d912ac517ee8471423fbaf59584",
  },
];

/** «1 990 ₽»: разряды и знак рубля через обычный пробел, как в карточках. */
export const formatTariffPrice = (value: number) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₽`;

export const calculatorJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Кэшбэк-гайд",
  brand: { "@type": "Person", name: "Василий Мещеряков" },
  offers: calculatorTariffs.map((t) => ({
    "@type": "Offer",
    name: t.title,
    price: t.price,
    priceCurrency: "RUB",
    url: "https://vasyaifin.ru/calculator/",
  })),
});
