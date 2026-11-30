import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/content/projects";
import { getUi } from "@/content/ui";
import { type Locale, projectPath } from "@/lib/i18n";

import { ArrowUpRightIcon } from "./icons";
import { TagList } from "./Section";

export function ProjectLinks({ project, locale }: { project: Project; locale: Locale }) {
  const t = getUi(locale).projects;
  const links = [
    project.links?.site && { href: project.links.site, label: t.site },
    project.links?.code && { href: project.links.code, label: t.code },
    project.links?.article && { href: project.links.article, label: t.article },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  if (links.length === 0) {
    return <span className="font-mono text-xs text-muted">{t.private}</span>;
  }

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline"
          >
            {link.label}
            <ArrowUpRightIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Painel no lugar da imagem para projeto sem captura de tela. */
function Placeholder({ project }: { project: Project }) {
  return (
    <div
      aria-hidden="true"
      className="flex size-full flex-col justify-center gap-1.5 bg-surface-2 bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-size-[18px_18px] px-8 font-mono text-sm"
    >
      <span className="text-muted">$ stack --{project.slug}</span>
      {project.stack.slice(0, 4).map((item) => (
        <span key={item} className="text-accent">
          <span className="text-muted">› </span>
          {item}
        </span>
      ))}
    </div>
  );
}

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const href = project.details ? projectPath(locale, project.slug) : undefined;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/60">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt[locale]}
            fill
            sizes="(min-width: 768px) 420px, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <Placeholder project={project} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-accent">{project.kind[locale]}</p>
        <h3 className="text-lg font-semibold tracking-tight">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h3>
        <p className="text-muted">{project.tagline[locale]}</p>

        {project.highlights ? (
          <ul className="flex flex-wrap gap-1.5">
            {project.highlights[locale].map((item) => (
              <li key={item} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-fg">
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-col gap-3 pt-2">
          <TagList items={project.stack} />
          <ProjectLinks project={project} locale={locale} />
        </div>
      </div>
    </article>
  );
}

/** Linha compacta para a lista de projetos menores. */
export function ProjectRow({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <li className="grid gap-2 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-6">
      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-medium">{project.name}</span>
          <span className="font-mono text-xs text-muted">{project.kind[locale]}</span>
        </p>
        <p className="mt-1 text-muted">{project.tagline[locale]}</p>
        <p className="mt-2 font-mono text-xs text-muted">{project.stack.join(" / ")}</p>
      </div>
      <div className="sm:pt-0.5">
        <ProjectLinks project={project} locale={locale} />
      </div>
    </li>
  );
}
