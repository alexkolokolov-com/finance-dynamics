import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import { acceptCookies, hasCookieConsent } from "@/lib/cookieConsent";
import { Varioqub } from "@/components/Varioqub";
import { trackDiagnosticCart, trackFizfinCart, trackGuideCart } from "@/lib/ymGoals";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  delete window.ym;
  delete window.ymab;
});

afterEach(() => {
  cleanup();
  document.querySelectorAll('script[src*="yandex"], #varioqub-antiflicker-style').forEach((node) => node.remove());
  document.documentElement.classList.remove("varioqub-antiflicker");
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Yandex consent", () => {
  it("accepts only cookie_consent = accepted and persists the OK action", () => {
    expect(hasCookieConsent()).toBe(false);
    localStorage.setItem("cookie_consent", "rejected");
    expect(hasCookieConsent()).toBe(false);
    acceptCookies();
    expect(localStorage.getItem("cookie_consent")).toBe("accepted");
    expect(hasCookieConsent()).toBe(true);
  });

  it("loads Metrika 109783521 only after consent, once, keeping all init settings", async () => {
    const { startMetrika } = await import("@/lib/yandexMetrika");
    const ym = vi.fn();
    window.ym = ym;
    startMetrika();
    expect(ym).not.toHaveBeenCalled();
    expect(document.querySelector('script[src*="mc.yandex.ru"]')).toBeNull();
    acceptCookies();
    startMetrika();
    startMetrika();
    expect(ym).toHaveBeenCalledExactlyOnceWith(109783521, "init", {
      ssr: true, webvisor: true, clickmap: true, ecommerce: "dataLayer",
      referrer: document.referrer, url: location.href,
      accurateTrackBounce: true, trackLinks: true,
    });
    expect(document.querySelectorAll('script[src*="mc.yandex.ru"]')).toHaveLength(1);
  });

  it("does not load Varioqub or hide the page before consent; reacts to OK", () => {
    render(<Varioqub antiFlicker />);
    expect(document.querySelector('script[src*="abt.s3.yandex.net"]')).toBeNull();
    expect(document.documentElement.classList.contains("varioqub-antiflicker")).toBe(false);
    act(() => acceptCookies());
    expect(document.querySelectorAll('script[src*="abt.s3.yandex.net"]')).toHaveLength(1);
    expect(document.documentElement.classList.contains("varioqub-antiflicker")).toBe(true);
  });

  it("loads Varioqub with a saved acceptance and no duplicate script", () => {
    localStorage.setItem("cookie_consent", "accepted");
    render(<><Varioqub /><Varioqub /></>);
    expect(document.querySelectorAll('script[src*="abt.s3.yandex.net"]')).toHaveLength(1);
  });

  it.each([trackFizfinCart, trackGuideCart, trackDiagnosticCart])("drops a pre-consent goal instead of replaying it after OK", (track) => {
    vi.useFakeTimers();
    const ym = vi.fn();
    window.ym = ym;
    track();
    acceptCookies();
    vi.advanceTimersByTime(11000);
    expect(ym).not.toHaveBeenCalled();
    track();
    track();
    expect(ym).toHaveBeenCalledTimes(1);
    expect(ym.mock.calls[0].slice(0, 2)).toEqual([109783521, "reachGoal"]);
  });

  it("does not crash or retry goals while consent is absent and ym is missing", () => {
    vi.useFakeTimers();
    expect(() => trackDiagnosticCart()).not.toThrow();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("stops pending goal retries if consent is removed", () => {
    vi.useFakeTimers();
    acceptCookies();
    trackDiagnosticCart();
    localStorage.removeItem("cookie_consent");
    const ym = vi.fn();
    window.ym = ym;
    vi.advanceTimersByTime(1000);
    expect(ym).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });
});