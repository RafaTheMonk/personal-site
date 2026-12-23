import { type Article, education } from "@/content/more";
import { profile } from "@/content/profile";

import { articlePath, homePath, htmlLang, type Locale } from "./i18n";
import { site } from "./site";

/**
 * Dados estruturados (schema.org) para os buscadores: dizem de quem é o site
 * e quem escreveu cada artigo. Só entra aqui o que já aparece na página.
 */
const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

function person(locale: Locale) {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: site.url,
    image: site.avatar,
    description: profile.intro[locale],
    jobTitle: profile.now[0].role[locale],
    worksFor: profile.now.map(({ org }) => ({ "@type": "Organization", name: org })),
    affiliation: { "@type": "CollegeOrUniversity", name: education[0].school },
    address: { "@type": "PostalAddress", addressLocality: "Salvador", addressRegion: "BA", addressCountry: "BR" },
    sameAs: Object.values(site.links),
  };
}

export function homeStructuredData(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": websiteId, name: site.name, url: site.url, inLanguage: Object.values(htmlLang) },
      {
        "@type": "ProfilePage",
        url: new URL(homePath(locale), site.url).href,
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      person(locale),
    ],
  };
}

/** O artigo é sempre em português, então as duas versões descrevem a mesma página. */
export function articleStructuredData(article: Article) {
  const url = `${site.url}${articlePath("pt", article.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: htmlLang.pt,
    url,
    mainEntityOfPage: url,
    image: `${site.url}/opengraph-image`,
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
    sameAs: article.url,
  };
}
