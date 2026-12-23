/** Seção como capítulo de gibi: caixa de legenda com o número e título em letreiro. */
export function Section({
  id,
  kicker,
  title,
  lead,
  aside,
  children,
}: {
  id?: string;
  kicker?: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    // Sem id na <section>: o #hash da URL escolhe a página do livro, e um id igual
    // faria o navegador rolar o livro por conta própria.
    <section aria-labelledby={id ? `${id}-title` : undefined} className="px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-8 flex flex-wrap items-end gap-x-5 gap-y-3">
          {kicker ? <span className="caption -rotate-2 text-lg">{kicker}</span> : null}
          <h2 id={id ? `${id}-title` : undefined} className="comic-title text-5xl md:text-6xl">
            {title}
          </h2>
          {aside}
        </div>
        {lead ? <p className="mb-10 max-w-2xl text-lg text-muted">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-[2px] border border-hair bg-surface-2/50 px-2 py-0.5 font-mono text-xs font-semibold">
      {children}
    </span>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
