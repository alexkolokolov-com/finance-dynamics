import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router-dom";
import { CookieNotice } from "@/components/CookieNotice";
import { acceptCookies, hasCookieConsent } from "@/lib/cookieConsent";
import { trackDiagnosticCart, trackFizfinCart, trackGuideCart } from "@/lib/ymGoals";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  delete window.ym;
});

afterEach(() => {
  cleanup();
  document.querySelectorAll('script[src*="yandex"]').forEach((node) => node.remove());
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Informational cookie notice and immediate Yandex tracking", () => {
  it("accepts only cookie_consent = accepted and persists the OK action", () => {
    expect(hasCookieConsent()).toBe(false);
    localStorage.setItem("cookie_consent", "rejected");
    expect(hasCookieConsent()).toBe(false);
    acceptCookies();
    expect(localStorage.getItem("cookie_consent")).toBe("accepted");
    expect(hasCookieConsent()).toBe(true);
  });

  const runMetrikaBootstrap = (hostname: string) => {
    const html = readFileSync("index.html", "utf8");
    const bootstrap = html.match(/<!-- Yandex\.Metrika counter -->\s*<script[^>]*>([\s\S]*?)<\/script>/)?.[1];
    if (!bootstrap) throw new Error("Metrika bootstrap is missing");
    const anchor = document.createElement("script");
    document.head.appendChild(anchor);
    const ym = vi.fn();
    window.ym = ym;
    const location = { hostname, href: `https://${hostname}/` };
    new Function("window", "document", "location", "ym", bootstrap)(window, document, location, ym);
    const scripts = document.querySelectorAll('script[src*="mc.yandex.ru"]').length;
    anchor.remove();
    return { ym, scripts, location };
  };

  it.each(["vasyaifin.ru", "www.vasyaifin.ru"])(
    "initializes Metrika 109783521 immediately with the original settings on %s",
    (hostname) => {
      const { ym, scripts, location } = runMetrikaBootstrap(hostname);
      expect(localStorage.getItem("cookie_consent")).toBeNull();
      expect(ym).toHaveBeenCalledExactlyOnceWith(109783521, "init", {
        ssr: true, webvisor: true, clickmap: true, ecommerce: "dataLayer",
        referrer: document.referrer, url: location.href,
        accurateTrackBounce: true, trackLinks: true,
      });
      expect(scripts).toBe(1);
    },
  );

  it.each(["localhost", "id-preview--x.lovable.app", "x.lovableproject.com", "evil-vasyaifin.ru"])(
    "does not load or call Metrika on %s",
    (hostname) => {
      const { ym, scripts } = runMetrikaBootstrap(hostname);
      expect(ym).not.toHaveBeenCalled();
      expect(scripts).toBe(0);
    },
  );

  it.each([
    [trackFizfinCart, "fizfin_cart"],
    [trackGuideCart, "guide_cart"],
    [trackDiagnosticCart, "diagnostic_cart"],
  ] as const)("sends %s immediately without OK, once per session", (track, goal) => {
    const ym = vi.fn();
    window.ym = ym;
    track();
    track();
    expect(localStorage.getItem("cookie_consent")).toBeNull();
    expect(ym).toHaveBeenCalledExactlyOnceWith(109783521, "reachGoal", goal);
  });

  it("retries safely when Metrika is still loading, regardless of OK", () => {
    vi.useFakeTimers();
    expect(() => trackDiagnosticCart()).not.toThrow();
    expect(vi.getTimerCount()).toBe(1);
    const ym = vi.fn();
    window.ym = ym;
    vi.advanceTimersByTime(1000);
    expect(ym).toHaveBeenCalledExactlyOnceWith(109783521, "reachGoal", "diagnostic_cart");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("OK only dismisses the notice and persists the dismissal after remount", () => {
    vi.stubGlobal("ResizeObserver", class {
      observe() {}
      disconnect() {}
    });
    const ym = vi.fn();
    window.ym = ym;
    const first = render(<MemoryRouter><CookieNotice /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "ОК" }));
    expect(localStorage.getItem("cookie_consent")).toBe("accepted");
    expect(screen.queryByRole("region", { name: "Cookie" })).toBeNull();
    expect(ym).not.toHaveBeenCalled();
    first.unmount();
    render(<MemoryRouter><CookieNotice /></MemoryRouter>);
    expect(screen.queryByRole("region", { name: "Cookie" })).toBeNull();
    vi.unstubAllGlobals();
  });
});