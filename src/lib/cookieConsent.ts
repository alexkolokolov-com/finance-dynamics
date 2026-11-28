import { useSyncExternalStore } from "react";

const KEY = "cookie_consent";
const CHANGE_EVENT = "cookie-consent-change";
let acceptedInMemory = false;

/** Fail closed when storage is unavailable; an explicit click still works in this tab. */
export function hasCookieConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(KEY) === "accepted";
  } catch {
    return acceptedInMemory;
  }
}

export function acceptCookies(): void {
  acceptedInMemory = true;
  try {
    window.localStorage.setItem(KEY, "accepted");
  } catch {
    // The choice lasts for this tab when the browser prevents persistence.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function onCookieConsentChange(listener: () => void): () => void {
  const storageListener = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", storageListener);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", storageListener);
  };
}

export function useCookieConsent(): boolean {
  return useSyncExternalStore(onCookieConsentChange, hasCookieConsent, () => false);
}