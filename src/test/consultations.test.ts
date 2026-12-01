import { describe, expect, it } from "vitest";
import {
  BASE_PRICE,
  consultationCalendar,
  consultationPrice,
  seatWord,
} from "@/data/consultations";

const slot = (month: string) => {
  const found = consultationCalendar.find((c) => c.month === month);
  if (!found) throw new Error(`no slot for ${month}`);
  return found;
};

describe("consultation calendar prices", () => {
  it("has six months from December to May 2027", () => {
    expect(consultationCalendar.map((c) => c.month)).toEqual([
      "Декабрь",
      "Январь 2027",
      "Февраль 2027",
      "Март 2027",
      "Апрель 2027",
      "Май 2027",
    ]);
  });

  it("sells December at 16 000", () => {
    expect(consultationPrice(slot("Декабрь").discount)).toBe(16000);
  });

  it("sells January 2027 at 16 000 with 4 seats", () => {
    expect(consultationPrice(slot("Январь 2027").discount)).toBe(16000);
    expect(slot("Январь 2027").seats).toBe(4);
  });

  it("sells February 2027 at 14 000 with 2 seats", () => {
    expect(consultationPrice(slot("Февраль 2027").discount)).toBe(14000);
    expect(slot("Февраль 2027").seats).toBe(2);
  });

  it("sells March 2027 at 12 000 with 9 seats", () => {
    expect(consultationPrice(slot("Март 2027").discount)).toBe(12000);
    expect(slot("Март 2027").seats).toBe(9);
  });

  it("sells April 2027 at 10 000 with 10 seats", () => {
    expect(consultationPrice(slot("Апрель 2027").discount)).toBe(10000);
    expect(slot("Апрель 2027").seats).toBe(10);
  });

  it("sells May 2027 at 8 000 with 10 seats", () => {
    expect(consultationPrice(slot("Май 2027").discount)).toBe(8000);
    expect(slot("Май 2027").seats).toBe(10);
  });

  it("never discounts below 60%", () => {
    expect(Math.max(...consultationCalendar.map((c) => c.discount))).toBe(60);
    expect(consultationPrice(60)).toBe(8000);
    expect(BASE_PRICE).toBe(20000);
  });
});

describe("consultation calendar remaining seats", () => {
  it("matches the booking widget", () => {
    expect(consultationCalendar.map((c) => c.seats)).toEqual([1, 4, 2, 9, 10, 10]);
  });

  it("counts seats in Russian", () => {
    expect(seatWord(1)).toBe("место");
    expect(seatWord(2)).toBe("места");
    expect(seatWord(4)).toBe("места");
    expect(seatWord(5)).toBe("мест");
    expect(seatWord(10)).toBe("мест");
  });
});
