/**
 * Marca "Brito's Software": emblema (B num círculo dentro de um estouro de HQ)
 * e letreiro. As cores são fixas para a marca ser igual nos dois temas.
 */

const INK = "#141414";
const PAPER = "#fffaf0";

const BURST_POINTS =
  "100,6 118,53 167,23 147,75 195,87 150,113 180,160 127,147 117,195 93,153 57,187 60,137 8,140 43,103 5,70 55,63 33,17 78,43";

/** Atributos data-* passam direto para o <svg> (a animação de entrada procura por eles). */
type DataAttributes = { [key: `data-${string}`]: string | boolean | undefined };

export function BritosEmblem({
  className = "",
  title,
  ...data
}: { className?: string; title?: string } & DataAttributes) {
  return (
    <svg
      {...data}
      viewBox="0 0 200 200"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <polygon points={BURST_POINTS} fill="#ffd23f" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
      <circle cx="100" cy="100" r="56" fill="#e5402b" stroke={INK} strokeWidth="7" />
      <circle cx="100" cy="100" r="45" fill="none" stroke={PAPER} strokeWidth="2.5" strokeDasharray="5 6" opacity="0.7" />
      <text
        x="100"
        y="126"
        textAnchor="middle"
        fontSize="84"
        fill={PAPER}
        stroke={INK}
        strokeWidth="6"
        paintOrder="stroke"
        style={{ fontFamily: "var(--font-bangers), Impact, sans-serif" }}
      >
        B
      </text>
      <rect x="74" y="146" width="52" height="22" rx="11" fill="#2d68e0" stroke={INK} strokeWidth="5" />
      <text
        x="100"
        y="162"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill={PAPER}
        style={{ fontFamily: "var(--font-geist-mono), monospace" }}
      >
        {"</>"}
      </text>
    </svg>
  );
}

/** Emblema + letreiro. `size` controla tudo pela fonte. */
export function BritosLogo({ className = "", animated = false }: { className?: string; animated?: boolean }) {
  return (
    <div className={`flex items-center gap-[0.35em] ${className}`}>
      <BritosEmblem data-intro-emblem={animated || undefined} className={`size-[2.6em] shrink-0 ${animated ? "intro-emblem" : ""}`} />
      <div data-intro-fade={animated || undefined} className="flex flex-col items-start leading-none">
        <span
          className={`comic-title text-[1.5em] ${animated ? "intro-word" : ""}`}
          style={{ color: INK, textShadow: `0.05em 0.05em 0 ${PAPER}, 0.09em 0.09em 0 ${INK}` }}
        >
          Brito&apos;s
        </span>
        <span
          className={`comic-title mt-[0.12em] -rotate-2 border-[0.06em] bg-[#2d68e0] px-[0.25em] pb-[0.04em] pt-[0.1em] text-[0.72em] tracking-[0.08em] ${
            animated ? "intro-ribbon" : ""
          }`}
          style={{ color: PAPER, borderColor: INK, boxShadow: `0.08em 0.08em 0 ${INK}` }}
        >
          Software
        </span>
      </div>
    </div>
  );
}
