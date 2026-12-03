import { useEffect } from "react";

/**
 * Добавляет в <head> разметку schema.org (JSON-LD) на время жизни страницы
 * и убирает её при уходе. Передавайте объект, собранный вне компонента
 * или через useMemo, чтобы скрипт не пересоздавался на каждый рендер.
 */
export const useJsonLd = (data: Record<string, unknown>) => {
  const json = JSON.stringify(data);
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.page = "true";
    script.textContent = json;
    document.head.appendChild(script);
    return () => script.remove();
  }, [json]);
};
