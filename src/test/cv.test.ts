import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { cvContentHash } from "@/lib/cv";
import { cvPdfPath, locales } from "@/lib/i18n";

const publicDir = (path: string) => fileURLToPath(new URL(`../../public${path}`, import.meta.url));

describe("currículo em PDF", () => {
  it("os PDFs existem nos dois idiomas", () => {
    for (const locale of locales) {
      expect(existsSync(publicDir(cvPdfPath(locale))), cvPdfPath(locale)).toBe(true);
    }
  });

  it("os PDFs saíram do conteúdo atual (se falhar, rode npm run cv)", () => {
    const manifest = JSON.parse(readFileSync(publicDir("/cv.json"), "utf8")) as { hash: string; site: string };
    expect(manifest.hash, "o conteúdo do currículo mudou: rode npm run cv e faça commit dos PDFs").toBe(cvContentHash());
    expect(manifest.site).toBe("https://rafathemonk-portfolio.vercel.app");
  });
});
