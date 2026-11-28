import { hasCookieConsent } from "./cookieConsent";

export const METRIKA_ID = 109783521;
const SRC = `https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}`;
let initialized = false;

type Metrika = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };

export function startMetrika(): void {
  if (!hasCookieConsent() || initialized) return;
  const queue: Metrika = (...args) => {
    (queue.a ??= []).push(args);
  };
  queue.l = Date.now();
  const ym = (window.ym ??= queue);
  initialized = true;
  ym(METRIKA_ID, "init", {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: "dataLayer",
    referrer: document.referrer,
    url: window.location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
  if (!document.querySelector(`script[src="${SRC}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = SRC;
    document.head.appendChild(script);
  }
}