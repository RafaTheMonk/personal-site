import type { Metadata } from "next";

import type { Article } from "@/content/more";

import { articlePath, type Locale, switchLocalePath } from "./i18n";
import { ogSize } from "./og";
import { site } from "./site";

/** Quem define openGraph na página perde a imagem do arquivo opengraph-image, então ela vai junto. */
function shareImage(locale: Locale) {
  return [{ url: locale === "pt" ? "/opengraph-image" : "/en/opengraph-image", ...ogSize }];
}

/** Metadados de uma página, com o link para a mesma página no outro idioma. */
export function pageMetadata(
  locale: Locale,
  { title, fullTitle, description, path }: {
    title?: string;
    /** Título inteiro, sem o "| Rafael Brito" no fim. Usado na página inicial. */
    fullTitle?: string;
    description: string;
    path: string;
  },
): Metadata {
  const other = switchLocalePath(path);
  const pt = locale === "pt" ? path : other;
  const en = locale === "en" ? path : other;

  return {
    ...(fullTitle ? { title: { absolute: fullTitle } } : title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
      languages: { "pt-BR": pt, en, "x-default": pt },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: fullTitle ?? (title ? `${title} | ${site.name}` : site.name),
      description,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      images: shareImage(locale),
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Artigo só existe em português. A página em inglês muda o menu, não o texto,
 * então as duas apontam para o mesmo endereço e o Google não vê cópia.
 */
export function articleMetadata(article: Article): Metadata {
  const url = articlePath("pt", article.slug);
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: article.title,
      description: article.description,
      locale: "pt_BR",
      publishedTime: article.date,
      authors: [site.name],
      images: shareImage("pt"),
    },
    twitter: { card: "summary_large_image" },
  };
}
