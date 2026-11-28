import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { acceptCookies, useCookieConsent } from "@/lib/cookieConsent";
import { startMetrika } from "@/lib/yandexMetrika";

export function CookieNotice() {
  const accepted = useCookieConsent();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (accepted) startMetrika();
  }, [accepted]);

  useEffect(() => {
    const element = panel.current;
    if (accepted || !element) return;
    const updateSpace = () => {
      document.documentElement.style.setProperty("--cookie-notice-height", `${element.offsetHeight}px`);
    };
    updateSpace();
    const observer = new ResizeObserver(updateSpace);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--cookie-notice-height");
    };
  }, [accepted]);

  if (accepted) return null;

  return (
    <div ref={panel} className="cookie-notice fixed inset-x-0 bottom-0 z-[90] border-t border-border bg-background text-foreground font-body" role="region" aria-label="Cookie">
      <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3">
        <p className="min-w-0 flex-1 text-sm leading-relaxed">
          Мы используем cookie. Подробнее в{" "}
          <Link to="/privacy" className="underline underline-offset-2 hover:text-accent">Политике обработки персональных данных</Link>
        </p>
        <Button onClick={acceptCookies} className="h-11 shrink-0 px-5">ОК</Button>
      </div>
    </div>
  );
}