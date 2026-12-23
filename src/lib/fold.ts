/**
 * Geometria da folha dobrando. A pessoa puxa o canto de baixo, à direita, até
 * um ponto; a dobra é a reta que fica no meio do caminho entre os dois. De um
 * lado dela a folha continua no lugar, do outro ela aparece virada, espelhada.
 */
export type Point = { x: number; y: number };

export type Fold = {
  /** Parte da folha que continua no lugar. */
  kept: Point[];
  /** Verso da folha, já espelhado pela dobra. */
  flap: Point[];
  /** Ponto da dobra no meio do puxão e a direção dela, em graus. */
  middle: Point;
  angle: number;
  /** Quanto o canto andou, em pixels. */
  pull: number;
  /** Borda livre da folha (a antiga borda direita) e para onde ela aponta. */
  edge: Point;
  edgeAngle: number;
};

const deg = (rad: number) => (rad * 180) / Math.PI;

/** O papel não estica: preso na lombada, o canto alcança no máximo a largura da folha. */
export function reach(point: Point, width: number, height: number): Point {
  const dx = point.x;
  const dy = Math.min(point.y, height) - height;
  const distance = Math.hypot(dx, dy);
  if (distance <= width) return { x: dx, y: height + dy };
  return { x: (dx / distance) * width, y: height + (dy / distance) * width };
}

/** Caminho do canto na virada automática: um arco baixo, de 0 (assentada) a 1 (virada). */
export function arc(progress: number, width: number, height: number): Point {
  const theta = Math.PI * progress;
  return { x: width * Math.cos(theta), y: height - Math.min(width * 0.32, height * 0.42) * Math.sin(theta) };
}

/** Recorta o polígono pelo lado de dentro (sinal -1) ou de fora (sinal 1) da reta. */
function clip(polygon: Point[], side: (p: Point) => number, sign: 1 | -1): Point[] {
  const out: Point[] = [];
  polygon.forEach((a, i) => {
    const b = polygon[(i + 1) % polygon.length];
    const da = side(a) * sign;
    const db = side(b) * sign;
    if (da >= 0) out.push(a);
    if ((da > 0 && db < 0) || (da < 0 && db > 0)) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  });
  return out;
}

/** Null quando o canto está no lugar e não há dobra para desenhar. */
export function fold(target: Point, width: number, height: number): Fold | null {
  const corner = { x: width, y: height };
  const p = reach(target, width, height);
  const pull = Math.hypot(corner.x - p.x, corner.y - p.y);
  if (pull < 1) return null;

  const n = { x: (corner.x - p.x) / pull, y: (corner.y - p.y) / pull };
  const middle = { x: (corner.x + p.x) / 2, y: (corner.y + p.y) / 2 };
  const side = (q: Point) => (q.x - middle.x) * n.x + (q.y - middle.y) * n.y;
  const mirror = (q: Point) => {
    const d = side(q);
    return { x: q.x - 2 * d * n.x, y: q.y - 2 * d * n.y };
  };

  const sheet = [{ x: 0, y: 0 }, { x: width, y: 0 }, corner, { x: 0, y: height }];
  return {
    kept: clip(sheet, side, -1),
    flap: clip(sheet, side, 1).map(mirror),
    middle,
    angle: deg(Math.atan2(n.y, n.x)),
    pull,
    edge: p,
    edgeAngle: deg(Math.atan2(-2 * n.x * n.y, 1 - 2 * n.x * n.x)),
  };
}

/** Polígono no formato do clip-path. */
export function toClipPath(polygon: Point[]): string {
  if (polygon.length < 3) return "polygon(0 0)";
  return `polygon(${polygon.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(",")})`;
}
