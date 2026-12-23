import { createHash } from "node:crypto";

import { experience } from "@/content/experience";
import { awards, certificates, communities, education, languages } from "@/content/more";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillAreas } from "@/content/skills";
import { getUi } from "@/content/ui";
import { site } from "@/lib/site";

/**
 * Tudo o que o currículo mostra. A página /cv lê daqui, e o hash abaixo
 * também, então mudar qualquer coisa que aparece no currículo muda o hash.
 * A URL do site fica de fora: ela muda entre a máquina e a Vercel.
 */
export const cvSources = {
  name: site.name,
  email: site.email,
  links: site.links,
  profile: { location: profile.location, role: profile.role, about: profile.about },
  experience,
  projects: projects.filter((project) => project.featured || project.cv),
  awards,
  skills: skillAreas.map(({ title, skills }) => ({ title, skills })),
  education,
  certificates,
  communities,
  languages,
  labels: { pt: getUi("pt").cv, en: getUi("en").cv },
};

/**
 * Impressão digital do conteúdo do currículo. O `npm run cv` grava a mesma
 * no public/cv.json junto com os PDFs, e um teste compara as duas: se o
 * conteúdo mudou e os PDFs não foram gerados de novo, o teste acusa.
 */
export function cvContentHash(): string {
  return createHash("sha256").update(JSON.stringify(cvSources)).digest("hex").slice(0, 16);
}
