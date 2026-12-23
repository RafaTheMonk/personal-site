import { describe, expect, it } from "vitest";

import { writing } from "@/content/more";
import { site } from "@/lib/site";
import { articleStructuredData, homeStructuredData } from "@/lib/structured-data";

describe("dados estruturados", () => {
  it("ligam a página inicial à mesma pessoa nos dois idiomas", () => {
    for (const locale of ["pt", "en"] as const) {
      const graph = homeStructuredData(locale)["@graph"];
      expect(graph.map((item) => item["@type"])).toEqual(["WebSite", "ProfilePage", "Person"]);
      expect(graph[1]).toMatchObject({ mainEntity: { "@id": `${site.url}/#person` } });
    }
  });

  it("não publicam o e-mail", () => {
    expect(JSON.stringify(homeStructuredData("pt"))).not.toContain(site.email);
  });

  it("dão autor, data e endereço a cada artigo", () => {
    for (const article of writing) {
      expect(articleStructuredData(article)).toMatchObject({
        headline: article.title,
        datePublished: article.date,
        url: `${site.url}/articles/${article.slug}`,
        author: { name: site.name },
      });
    }
  });
});
