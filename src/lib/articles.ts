import { readFileSync } from "node:fs";
import { join } from "node:path";

import { type Article, writing } from "@/content/more";

export function getArticle(slug: string): Article | undefined {
  return writing.find((article) => article.slug === slug);
}

/** Texto do artigo em Markdown. Lido só no build, porque a página é estática. */
export function articleText(slug: string): string {
  return readFileSync(join(process.cwd(), "src/content/articles", `${slug}.md`), "utf8");
}

/** Tempo de leitura, a 200 palavras por minuto. */
export function readingMinutes(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
