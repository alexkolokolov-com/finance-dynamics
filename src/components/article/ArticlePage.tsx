import { useEffect, type ReactNode } from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/sections/Footer";
import { ArticleToc } from "./ArticleToc";

/**
 * Каркас страницы-статьи блога: шапка сайта, содержание статьи,
 * контент и подвал. Заголовок вкладки и описание
 * страницы проставляются автоматически.
 */
export const ArticlePage = ({
  title,
  description,
  published,
  modified,
  image,
  imageAlt,
  toc = true,
  children,
}: {
  /** Заголовок вкладки, без суффикса бренда */
  title: string;
  /** Описание страницы для поиска и соцсетей */
  description?: string;
  published?: string;
  modified?: string;
  image?: string;
  imageAlt?: string;
  toc?: boolean;
  children: ReactNode;
}) => {
  const absoluteImage = image?.startsWith("/") ? `https://vasyaifin.ru${image}` : image;
  usePageMeta({ title, description, image: absoluteImage, imageAlt });

  // Разметка статьи для поисковиков и AI-ассистентов
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.article = "true";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      ...(published ? { datePublished: published } : {}),
      ...(modified ? { dateModified: modified } : {}),
      ...(absoluteImage ? { image: absoluteImage } : {}),
      inLanguage: "ru-RU",
      mainEntityOfPage: `https://vasyaifin.ru${window.location.pathname}`,
      author: { "@type": "Person", name: "Василий Мещеряков", url: "https://vasyaifin.ru/", sameAs: ["https://t.me/Vasily_Mescheryakov"] },
      publisher: { "@type": "Organization", name: "Вася и финансы", url: "https://vasyaifin.ru/" },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [title, description, published, modified, absoluteImage]);

  return (
    <main className="bg-background text-foreground">
      <SiteHeader />
      {toc ? <ArticleToc title="Содержание" /> : null}

      {children}

      <Footer />
    </main>
  );
};
