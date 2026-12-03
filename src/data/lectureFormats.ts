// Форматы и цены на /lectures (блок «Форматы и цены»).
// Карточки и разметка цены для поисковиков берут числа отсюда.

export type LectureFormat = {
  kicker: string;
  /** название формата без типографики – для разметки */
  name: string;
  /** заголовок карточки с неразрывными пробелами */
  title: string;
  text: string;
  /** цена «от», в рублях */
  minPrice: number;
};

export const lectureFormats: LectureFormat[] = [
  {
    kicker: "Разовое выступление",
    name: "Лекция для сообщества или команды",
    title: "Лекция для\u00A0сообщества или\u00A0команды.",
    text: "45–90 минут + Q&A. Оффлайн или\u00A0онлайн. Одна тема, подготовка под\u00A0аудиторию.",
    minPrice: 50000,
  },
  {
    kicker: "Полноценный курс",
    name: "Программа для сотрудников",
    title: "Программа для\u00A0сотрудников.",
    text: "Серия лекций, домашние задания, разборы. Программа под\u00A0задачи и\u00A0специфику компании.",
    minPrice: 300000,
  },
];

/** «50 000 ₽» с неразрывными пробелами, как в карточках. */
export const formatLecturePrice = (value: number) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")}\u00A0₽`;

export const lecturesJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Лекции о личных финансах",
  provider: { "@type": "Person", name: "Василий Мещеряков" },
  offers: lectureFormats.map((f) => ({
    "@type": "Offer",
    name: f.name,
    priceCurrency: "RUB",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: f.minPrice,
      priceCurrency: "RUB",
    },
    url: "https://vasyaifin.ru/lectures/",
  })),
});
