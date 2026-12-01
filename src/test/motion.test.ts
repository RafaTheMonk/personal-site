import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { cssEase, duration, introHoldMs } from "@/lib/motion";

const css = readFileSync(fileURLToPath(new URL("../app/globals.css", import.meta.url)), "utf8");

/** Valor de uma variável do :root no globals.css. */
function cssVar(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`--${name} não existe no globals.css`);
  return match[1].trim();
}

describe("regras de movimento", () => {
  it("as durações do CSS batem com as do TypeScript", () => {
    for (const [name, ms] of Object.entries(duration)) {
      expect(cssVar(`dur-${name}`), name).toBe(`${ms}ms`);
    }
  });

  it("as curvas do CSS batem com as do TypeScript", () => {
    for (const [name, curve] of Object.entries(cssEase)) {
      expect(cssVar(`ease-${name}`), name).toBe(curve);
    }
  });

  it("a tela de entrada fica parada o mesmo tempo no CSS e no TypeScript", () => {
    expect(cssVar("intro-hold")).toBe(`${introHoldMs}ms`);
  });

  it("nenhuma animação do CSS usa duração solta fora das variáveis", () => {
    const animations = css.match(/^\s*(animation|transition)[^;]*;/gm) ?? [];
    for (const rule of animations) {
      // atrasos de coreografia (ex.: 250ms) podem ser soltos; a duração vem logo depois do nome
      expect(rule, rule).not.toMatch(/(animation|transition):\s*[\w-]+\s+\d+ms/);
    }
  });
});
