import { describe, expect, it } from "vitest";

import { arc, fold, type Point, reach, toClipPath } from "@/lib/fold";

const W = 1000;
const H = 600;

function area(polygon: Point[]): number {
  return Math.abs(
    polygon.reduce((sum, a, i) => {
      const b = polygon[(i + 1) % polygon.length];
      return sum + a.x * b.y - b.x * a.y;
    }, 0) / 2,
  );
}

describe("dobra da folha", () => {
  it("canto no lugar não tem dobra", () => {
    expect(fold({ x: W, y: H }, W, H)).toBeNull();
  });

  it("o que fica mais o que virou dá sempre a folha inteira", () => {
    for (const progress of [0.05, 0.2, 0.5, 0.8, 0.99]) {
      const f = fold(arc(progress, W, H), W, H)!;
      expect(area(f.kept) + area(f.flap)).toBeCloseTo(W * H, 0);
    }
  });

  it("no fim da virada não sobra folha no lugar", () => {
    const f = fold(arc(1, W, H), W, H)!;
    expect(area(f.kept)).toBeCloseTo(0, 3);
    for (const p of f.flap) expect(p.x).toBeLessThanOrEqual(0.001);
  });

  it("o papel não estica além da lombada", () => {
    for (const p of [{ x: -5000, y: -900 }, { x: 3000, y: 100 }, { x: 0, y: -4000 }]) {
      const r = reach(p, W, H);
      expect(Math.hypot(r.x, r.y - H)).toBeLessThanOrEqual(W + 0.001);
    }
  });

  it("polígono vazio vira um recorte que esconde tudo", () => {
    expect(toClipPath([])).toBe("polygon(0 0)");
  });
});
