export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

/** Um valor em cada idioma. O TypeScript reclama se faltar algum. */
export type Localized<T = string> = Record<Locale, T>;

export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };

export function homePath(locale: Locale): string {
  return locale === "pt" ? "/" : "/en";
}

export function projectsPath(locale: Locale): string {
  return locale === "pt" ? "/projects" : "/en/projects";
}

export function projectPath(locale: Locale, slug: string): string {
  return `${projectsPath(locale)}/${slug}`;
}

/** Idioma de uma rota, pelo prefixo /en. */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}

/** Mesma página no outro idioma. Usado pelo botão PT/EN. */
export function switchLocalePath(pathname: string): string {
  if (localeFromPath(pathname) === "en") {
    const rest = pathname.slice("/en".length);
    return rest === "" ? "/" : rest;
  }
  return pathname === "/" ? "/en" : `/en${pathname}`;
}
