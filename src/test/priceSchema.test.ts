import { describe, it, expect } from "vitest";
import { consultationStages } from "@/data/consultationStages";
import { consultationCalendar, consultationPrice, consultationJsonLd } from "@/data/consultations";
import { calculatorTariffs, calculatorJsonLd, formatTariffPrice } from "@/data/calculatorTariffs";
import { lectureFormats, lecturesJsonLd, formatLecturePrice } from "@/data/lectureFormats";

describe("этапы консультации", () => {
  it("четыре этапа 01–04 в одном источнике", () => {
    expect(consultationStages.map((s) => `${s.n} ${s.title}`)).toEqual([
      "01 Диагностика",
      "02 Модель бюджета",
      "03 Стратегия капитала",
      "04 Сопровождение",
    ]);
  });
});

describe("разметка цен", () => {
  it("/consultations: диапазон цен и число предложений из календаря", () => {
    const prices = consultationCalendar.map((c) => consultationPrice(c.discount));
    const { offers } = consultationJsonLd();
    expect(offers.priceCurrency).toBe("RUB");
    expect(offers.lowPrice).toBe(Math.min(...prices));
    expect(offers.highPrice).toBe(Math.max(...prices));
    expect(offers.offerCount).toBe(consultationCalendar.length);
  });

  it("/calculator: Месяц 490, Квартал 1990, Год 5990", () => {
    expect(calculatorJsonLd().offers.map((o) => [o.name, o.price, o.priceCurrency])).toEqual([
      ["Месяц", 490, "RUB"],
      ["Квартал", 1990, "RUB"],
      ["Год", 5990, "RUB"],
    ]);
    expect(calculatorTariffs.map((t) => t.oldPrice)).toEqual([1000, 2490, 11490]);
    expect(calculatorTariffs.map((t) => formatTariffPrice(t.price))).toEqual(["490 ₽", "1 990 ₽", "5 990 ₽"]);
    expect(formatTariffPrice(11490)).toBe("11 490 ₽");
  });

  it("/lectures: от 50 000 и от 300 000", () => {
    expect(
      lecturesJsonLd().offers.map((o) => [o.name, o.priceSpecification.minPrice, o.priceCurrency]),
    ).toEqual([
      ["Лекция для сообщества или команды", 50000, "RUB"],
      ["Программа для сотрудников", 300000, "RUB"],
    ]);
    expect(lectureFormats.map((f) => formatLecturePrice(f.minPrice))).toEqual([
      "50\u00A0000\u00A0₽",
      "300\u00A0000\u00A0₽",
    ]);
  });
});
