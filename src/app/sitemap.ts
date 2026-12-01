import type { MetadataRoute } from "next";

import { projectsWithPage } from "@/content/projects";
import { cvPath, homePath, projectPath, projectsPath } from "@/lib/i18n";
import { site } from "@/lib/site";

function entry(pt: string, en: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${site.url}${pt}`,
    alternates: { languages: { "pt-BR": `${site.url}${pt}`, en: `${site.url}${en}` } },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry(homePath("pt"), homePath("en")),
    entry(projectsPath("pt"), projectsPath("en")),
    entry(cvPath("pt"), cvPath("en")),
    ...projectsWithPage().map((project) =>
      entry(projectPath("pt", project.slug), projectPath("en", project.slug)),
    ),
  ];
}
