import type { Metadata } from "next";

import { type Locale, switchLocalePath } from "./i18n";
import { ogSize } from "./og";
import { site } from "./site";

/** Quem define openGraph na página perde a imagem do arquivo opengraph-image, então ela vai junto. */
function shareImage(locale: Locale) {
  return [{ url: locale === "pt" ? "/opengraph-image" : "/en/opengraph-image", ...ogSize }];
}

/** Metadados de uma página, com o link para a mesma página no outro idioma. */
export function pageMetadata(
  locale: Locale,
  { title, description, path }: { title?: string; description: string; path: string },
): Metadata {
  const other = switchLocalePath(path);
  const pt = locale === "pt" ? path : other;
  const en = locale === "en" ? path : other;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
      languages: { "pt-BR": pt, en, "x-default": pt },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      images: shareImage(locale),
    },
    twitter: { card: "summary_large_image" },
  };
}
