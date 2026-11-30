/** Peças visuais do estilo HQ, todas decorativas (aria-hidden). */

/** Estouro com texto, tipo "POW!". */
export function Burst({
  children,
  className = "",
  tone = "red",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "red" | "yellow" | "blue";
}) {
  const fill = { red: "var(--red)", yellow: "var(--yellow)", blue: "var(--blue)" }[tone];
  const text = tone === "yellow" ? "var(--on-color)" : "#fffaf0";

  return (
    <span aria-hidden="true" className={`pointer-events-none relative inline-grid place-items-center ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full drop-shadow-[3px_3px_0_var(--shadow)]">
        <polygon
          points="60,4 71,32 100,14 88,45 117,52 90,68 108,96 76,88 70,117 56,92 34,112 36,82 5,84 26,62 3,42 33,38 20,10 47,26"
          fill={fill}
          stroke="var(--line)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <span className="comic-title relative -rotate-6 px-3 text-center text-[1.35em]" style={{ color: text }}>
        {children}
      </span>
    </span>
  );
}

/** Linhas de movimento atrás de um elemento. A cor vem do `color` (text-*). */
export function SpeedLines({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className={`pointer-events-none ${className}`}>
      {Array.from({ length: 18 }).map((_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const x1 = 100 + Math.cos(angle) * 46;
        const y1 = 100 + Math.sin(angle) * 46;
        const x2 = 100 + Math.cos(angle) * 98;
        const y2 = 100 + Math.sin(angle) * 98;
        return (
          <line
            key={i}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke="currentColor"
            strokeWidth={i % 2 ? 2 : 3.5}
            strokeLinecap="round"
            opacity="0.55"
          />
        );
      })}
    </svg>
  );
}
