/** Seção com o título à esquerda (em tela larga) e o conteúdo à direita. */
export function Section({
  id,
  title,
  lead,
  children,
}: {
  id?: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 md:grid-cols-[11rem_1fr] md:gap-12 md:py-20">
        <div>
          <h2
            id={id ? `${id}-title` : undefined}
            className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-accent md:sticky md:top-24"
          >
            {title}
          </h2>
        </div>
        <div className="min-w-0">
          {lead ? <p className="mb-8 max-w-2xl text-lg text-muted">{lead}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-line bg-surface-2/60 px-2 py-0.5 font-mono text-xs text-muted">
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
