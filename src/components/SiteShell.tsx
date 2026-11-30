import Link from "next/link";

import { getUi } from "@/content/ui";
import { homePath, htmlLang, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

import { GitHubIcon, LinkedInIcon } from "./icons";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = getUi(locale);
  const home = homePath(locale);
  const nav = [
    { href: `${home}#projects`, label: t.nav.projects },
    { href: `${home}#experience`, label: t.nav.experience },
    { href: `${home}#writing`, label: t.nav.writing },
    { href: `${home}#contact`, label: t.nav.contact },
  ];

  return (
    <div lang={htmlLang[locale]} className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        {t.skip}
      </a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-5">
          <Link href={home} className="font-mono text-sm font-semibold tracking-tight">
            rafael<span className="text-accent">.brito</span>
          </Link>
          <nav aria-label={locale === "pt" ? "Principal" : "Main"} className="ml-auto hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <LocaleSwitch label={t.switchTo} short={t.switchToShort} />
            <ThemeToggle label={t.theme} />
          </div>
        </div>
      </header>

      <main id="content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.made}
          </p>
          <div className="flex items-center gap-4">
            <a href={site.links.github} className="inline-flex items-center gap-1.5 hover:text-fg">
              <GitHubIcon /> GitHub
            </a>
            <a href={site.links.linkedin} className="inline-flex items-center gap-1.5 hover:text-fg">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
