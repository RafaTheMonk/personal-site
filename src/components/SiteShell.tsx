import Link from "next/link";

import { getUi } from "@/content/ui";
import { cvPath, homePath, htmlLang, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

import { BritosEmblem } from "./BritosLogo";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

export function SiteShell({
  locale,
  book = false,
  children,
}: {
  locale: Locale;
  /** Home em modo livro: ocupa a tela inteira, sem rolagem da página e sem rodapé. */
  book?: boolean;
  children: React.ReactNode;
}) {
  const t = getUi(locale);
  const home = homePath(locale);
  const nav = [
    { href: `${home}#projects`, label: t.nav.projects },
    { href: `${home}#experience`, label: t.nav.experience },
    { href: `${home}#writing`, label: t.nav.writing },
    { href: `${home}#contact`, label: t.nav.contact },
    { href: cvPath(locale), label: t.nav.cv },
  ];

  return (
    <div lang={htmlLang[locale]} className={`paper bg-bg flex flex-col ${book ? "book-shell h-dvh overflow-hidden" : "min-h-dvh"}`}>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        {t.skip}
      </a>

      <header className="no-print sticky top-0 z-40 paper bg-bg shadow-[0_1px_0_var(--hair),0_6px_14px_-8px_var(--shadow)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
          <Link href={home} className="flex items-center gap-2">
            {/* data-brand-emblem: é aqui que o emblema da tela de entrada pousa */}
            <BritosEmblem data-brand-emblem className="size-10 shrink-0 transition-transform hover:-rotate-12" />
            <span className="comic-title text-2xl">
              Rafael <span className="text-red">Brito</span>
            </span>
          </Link>
          {book ? null : (
          <nav aria-label={locale === "pt" ? "Principal" : "Main"} className="ml-auto hidden md:block">
            <ul className="flex items-center gap-6 text-sm font-semibold uppercase tracking-wide">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="decoration-red decoration-[3px] underline-offset-[6px] hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          )}
          <div className={`ml-auto flex items-center gap-2.5 ${book ? "" : "md:ml-0"}`}>
            <LocaleSwitch label={t.switchTo} short={t.switchToShort} />
            <ThemeToggle label={t.theme} />
          </div>
        </div>
      </header>

      <main id="content" className={book ? "min-h-0 flex-1" : "flex-1"}>
        {children}
      </main>

      {book ? null : <Footer locale={locale} />}
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  return (
      <footer className="no-print border-t border-hair">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted">
              © {new Date().getFullYear()} {site.name}. {t.footer.made}
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm font-semibold">
            <a href={site.links.github} className="inline-flex items-center gap-1.5 hover:text-red">
              <GitHubIcon /> GitHub
            </a>
            <a href={site.links.linkedin} className="inline-flex items-center gap-1.5 hover:text-red">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
  );
}
