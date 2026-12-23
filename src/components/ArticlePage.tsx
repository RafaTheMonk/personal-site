import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import type { Article } from "@/content/more";
import { getUi } from "@/content/ui";
import { articleText, readingMinutes } from "@/lib/articles";
import { formatDay } from "@/lib/dates";
import { homePath, type Locale } from "@/lib/i18n";
import { articleStructuredData } from "@/lib/structured-data";

import { ArrowLeftIcon, LinkedInIcon } from "./icons";
import { JsonLd } from "./JsonLd";

export function ArticlePage({ article, locale }: { article: Article; locale: Locale }) {
  const t = getUi(locale).writing;
  const text = articleText(article.slug);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 md:py-14">
      <JsonLd data={articleStructuredData(article)} />
      {/* volta para a página de artigos do livro da home */}
      <Link href={`${homePath(locale)}#writing`} className="comic-btn inline-flex items-center gap-2 bg-surface px-4 py-2 text-sm font-bold">
        <ArrowLeftIcon /> {t.back}
      </Link>

      <article className="panel mt-8 overflow-hidden">
        <header className="halftone bg-yellow px-6 py-8 text-[#1f1b16] md:px-12 md:py-10">
          <p className="font-mono text-xs font-bold uppercase tracking-wider">
            {article.topic[locale]} · <time dateTime={article.date}>{formatDay(article.date, locale)}</time> ·{" "}
            {readingMinutes(text)} {t.minutes}
          </p>
          <h1 lang="pt-BR" className="mt-4 text-3xl font-extrabold leading-tight text-balance md:text-[2.6rem]">
            {article.title}
          </h1>
          {t.note ? <p className="mt-4 text-sm font-semibold">{t.note}</p> : null}
        </header>

        <div lang="pt-BR" className="prose px-6 py-8 md:px-12 md:py-10">
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noreferrer">
                  {children}
                </a>
              ),
              // rola para o lado no celular, também pelo teclado
              pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
              table: ({ children }) => (
                <div tabIndex={0} className="overflow-x-auto">
                  <table>{children}</table>
                </div>
              ),
            }}
          >
            {text}
          </Markdown>
        </div>

        <footer className="border-t border-hair px-6 py-5 md:px-12">
          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-red"
          >
            <LinkedInIcon /> {t.original}
          </a>
        </footer>
      </article>
    </div>
  );
}
