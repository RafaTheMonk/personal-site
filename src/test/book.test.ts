import { describe, expect, it } from "vitest";

import { bookPages, hashForPage, pageIndexFromHash } from "@/lib/book";

describe("páginas do livro", () => {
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
