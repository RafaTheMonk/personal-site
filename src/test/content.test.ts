import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { experience } from "@/content/experience";
import { awards, education } from "@/content/more";
import { projects, projectsWithPage } from "@/content/projects";
import { formatMonth } from "@/lib/dates";

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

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
