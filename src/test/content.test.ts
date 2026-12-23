import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { experience } from "@/content/experience";
import { awards, education, writing } from "@/content/more";
import { projects, projectsWithPage } from "@/content/projects";
import { articleText, readingMinutes } from "@/lib/articles";
import { formatMonth } from "@/lib/dates";

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

describe("artigos", () => {
  it("têm um texto cada, e nenhum texto fica fora da lista", () => {
    const files = readdirSync(join(process.cwd(), "src/content/articles")).sort();
    expect(files).toEqual(writing.map((article) => `${article.slug}.md`).sort());
  });

  it("têm endereço, data e link válidos", () => {
    for (const article of writing) {
      expect(article.slug).toMatch(/^[a-z0-9-]+$/);
      expect(article.date).toMatch(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
      expect(article.url).toMatch(/^https:\/\/www\.linkedin\.com\/pulse\//);
      expect(article.description.length, article.slug).toBeLessThanOrEqual(160);
    }
  });

  it("aparecem do mais novo para o mais antigo", () => {
    const dates = writing.map((article) => article.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("não repetem o título no texto e fecham todo bloco de código", () => {
    for (const { slug } of writing) {
      const text = articleText(slug);
      expect((text.match(/^```/gm) ?? []).length % 2, slug).toBe(0);
      expect(text.replace(/^```[\s\S]*?^```/gm, ""), slug).not.toMatch(/^# /m);
      expect(readingMinutes(text), slug).toBeGreaterThan(0);
    }
  });
});

describe("projetos", () => {
  it("têm slug único e só com letras minúsculas, números e hífen", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it("apontam para imagens que existem em public/", () => {
    for (const project of projects) {
      if (!project.image) continue;
      expect(existsSync(join(process.cwd(), "public", project.image.src)), project.image.src).toBe(true);
    }
  });

  it("apontam para vídeos que existem em public/", () => {
    for (const project of projects) {
      if (!project.video) continue;
      expect(existsSync(join(process.cwd(), "public", project.video.src)), project.video.src).toBe(true);
    }
  });

  it("em destaque são quatro, todos com imagem e página própria", () => {
    const featured = projects.filter((project) => project.featured);
    expect(featured).toHaveLength(4);
    for (const project of featured) {
      expect(project.image, project.slug).toBeDefined();
      expect(project.details, project.slug).toBeDefined();
    }
  });

  it("usam só links https", () => {
    for (const project of projects) {
      for (const url of Object.values(project.links ?? {})) expect(url).toMatch(/^https:\/\//);
    }
  });

  it("mantêm a página do Justina AI, que o site antigo já tinha", () => {
    expect(projectsWithPage().map((project) => project.slug)).toContain("justina-ai");
  });

  it("têm os mesmos itens nas duas línguas", () => {
    for (const project of projects) {
      if (project.highlights) expect(project.highlights.en).toHaveLength(project.highlights.pt.length);
      if (project.details) {
        expect(project.details.built.en).toHaveLength(project.details.built.pt.length);
        expect(project.details.decisions?.en.length).toBe(project.details.decisions?.pt.length);
        expect(project.details.results?.en.length).toBe(project.details.results?.pt.length);
      }
    }
  });
});

describe("datas", () => {
  it("estão no formato AAAA-MM e o fim não vem antes do início", () => {
    for (const item of [...experience, ...education]) {
      expect(item.start).toMatch(MONTH);
      if (item.end) {
        expect(item.end).toMatch(MONTH);
        expect(item.end >= item.start).toBe(true);
      }
    }
    for (const award of awards) expect(award.date).toMatch(MONTH);
  });

  it("formatam nas duas línguas", () => {
    expect(formatMonth("2026-05", "pt")).toBe("mai 2026");
    expect(formatMonth("2026-05", "en")).toBe("May 2026");
    expect(() => formatMonth("2026-13", "pt")).toThrow();
  });

  it("experiência tem os mesmos tópicos nas duas línguas", () => {
    for (const job of experience) expect(job.points.en).toHaveLength(job.points.pt.length);
  });
});

describe("competências com prova", () => {
  it("todo link interno aponta para uma página que existe", async () => {
    const { skillAreas } = await import("@/content/skills");
    const { bookPages } = await import("@/lib/book");
    const slugs = projectsWithPage().map((project) => project.slug);
    for (const item of skillAreas.flatMap((area) => area.evidence)) {
      if (item.href.startsWith("#")) expect(bookPages).toContain(item.href.slice(1));
      else if (item.href.startsWith("/projects/")) expect(slugs).toContain(item.href.replace("/projects/", ""));
      else expect(item.href).toMatch(/^https:\/\//);
    }
  });

  it("cada área tem as mesmas competências nas duas línguas e pelo menos uma prova", async () => {
    const { skillAreas } = await import("@/content/skills");
    for (const area of skillAreas) {
      expect(area.skills.en).toHaveLength(area.skills.pt.length);
      expect(area.evidence.length).toBeGreaterThan(0);
    }
  });
});
