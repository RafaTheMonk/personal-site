/** Páginas do livro da home, na ordem. O id vira o #hash da URL. */
export const bookPages = ["cover", "about", "projects", "experience", "awards", "writing", "education", "contact"] as const;

export type BookPage = (typeof bookPages)[number];

/** Índice da página a partir do #hash. Hash desconhecido abre a capa. */
export function pageIndexFromHash(hash: string): number {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const index = bookPages.indexOf(id as BookPage);
  return index === -1 ? 0 : index;
}

/** Hash da página. A capa não tem hash, para a URL ficar limpa. */
export function hashForPage(index: number): string {
  return index <= 0 ? "" : `#${bookPages[index]}`;
}
