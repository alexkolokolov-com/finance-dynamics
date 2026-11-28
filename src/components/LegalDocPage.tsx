import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/sections/Footer";

const LINK_RE = /(vasyaifin\.ru\/(?:privacy|consent-ads|consent)\b|nivz@mail\.ru)/g;

function inline(text: string): ReactNode[] {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part === "nivz@mail.ru")
      return <a key={i} href="mailto:nivz@mail.ru" className="chalk-accent underline">{part}</a>;
    return <Link key={i} to={part.replace("vasyaifin.ru", "")} className="chalk-accent underline">{part}</Link>;
  });
}

export function LegalDocPage({ markdown, description }: { markdown: string; description: string }) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const title = (lines.find((l) => l.startsWith("# ")) ?? "").slice(2).trim();
  usePageMeta({ title, description, noindex: true });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul${blocks.length}`} className="space-y-2 mb-4">
        {list.map((li, i) => (
          <li key={i} className="flex gap-3 chalk-text text-base md:text-lg leading-relaxed">
            <span className="chalk-accent shrink-0">•</span>
            <span>{inline(li)}</span>
          </li>
        ))}
      </ul>,
    );
    list = [];
  };
  lines.forEach((raw, i) => {
    const l = raw.trim();
    if (l.startsWith("- ")) return void list.push(l.slice(2));
    flush();
    if (!l || l.startsWith("# ")) return;
    if (l.startsWith("### "))
      blocks.push(<h3 key={i} className="font-chalk chalk-text text-2xl md:text-3xl mt-8 mb-4">{inline(l.slice(4))}</h3>);
    else if (l.startsWith("## "))
      blocks.push(<h2 key={i} className="font-chalk chalk-accent text-3xl md:text-4xl mt-12 mb-5">{inline(l.slice(3))}</h2>);
    else blocks.push(<p key={i} className="chalk-text text-base md:text-lg leading-relaxed mb-4">{inline(l)}</p>);
  });
  flush();

  return (
    <main className="bigbudget-theme min-h-screen px-4 py-10 md:py-16 pt-24 md:pt-28">
      <SiteHeader />
      <div className="mx-auto max-w-3xl blackboard-frame">
        <article className="blackboard-inner relative px-5 py-10 md:px-14 md:py-14">
          <div className="text-center mb-10">
            <h1 className="font-chalk chalk-text text-3xl md:text-5xl leading-tight">
              <span className="chalk-underline">{title}</span>
            </h1>
          </div>
          {blocks}
        </article>
      </div>
      <Footer />
    </main>
  );
}
