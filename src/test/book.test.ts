import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { bookPages, hashForPage, pageIndexFromHash } from "@/lib/book";

const css = readFileSync(fileURLToPath(new URL("../app/globals.css", import.meta.url)), "utf8");

describe("páginas do livro", () => {
  it("toda página com hash abre certa já na primeira pintura", () => {
    for (const page of bookPages.slice(1)) expect(css).toContain(`[data-open="${page}"] [data-page="${page}"]`);
  });

  it("abre a página certa pelo #hash", () => {
    expect(pageIndexFromHash("#projects")).toBe(bookPages.indexOf("projects"));
    expect(pageIndexFromHash("contact")).toBe(bookPages.indexOf("contact"));
  });

  it("hash vazio ou desconhecido abre a capa", () => {
    expect(pageIndexFromHash("")).toBe(0);
    expect(pageIndexFromHash("#nao-existe")).toBe(0);
  });

  it("a capa não tem hash e as outras páginas têm", () => {
    expect(hashForPage(0)).toBe("");
    expect(hashForPage(2)).toBe("#projects");
  });

  it("ida e volta pelo hash dá a mesma página", () => {
    bookPages.forEach((_, index) => {
      expect(pageIndexFromHash(hashForPage(index))).toBe(index);
    });
  });
});
