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
    // herda a cor de quem está em volta: tinta sobre o amarelo, texto normal no card
    return <span className="font-mono text-xs font-semibold opacity-70">{t.private}</span>;
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="comic-btn relative z-10 inline-flex items-center gap-1 bg-surface px-3 py-1 text-xs font-bold uppercase tracking-wide"
          >
            {link.label}
            <ArrowUpRightIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Quadro no lugar da imagem para projeto sem captura de tela. */
function Placeholder({ project }: { project: Project }) {
  return (
    <div aria-hidden="true" className="halftone flex size-full flex-col justify-center gap-1.5 bg-blue px-8 font-mono text-sm font-semibold text-[#fffaf0]">
      <span className="opacity-80">$ stack --{project.slug}</span>
      {project.stack.slice(0, 4).map((item) => (
        <span key={item}>
          <span className="opacity-70">› </span>
          {item}
        </span>
      ))}
    </div>
  );
}

export function ProjectCard({ project, locale, number }: { project: Project; locale: Locale; number?: number }) {
  const href = project.details ? projectPath(locale, project.slug) : undefined;

  return (
    <article className="panel group relative flex flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-1 hover:shadow-[9px_9px_0_var(--shadow)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b-[3px] border-line">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt[locale]}
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <Placeholder project={project} />
        )}
        {number ? (
          <span className="comic-title absolute left-3 top-3 grid size-12 place-items-center rounded-full border-[3px] border-line bg-red text-2xl text-[#fffaf0] shadow-[3px_3px_0_var(--shadow)]">
            #{number}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="caption self-start text-sm">{project.kind[locale]}</p>
        <h3 className="comic-title text-3xl">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h3>
        <p className="text-[0.98rem] leading-relaxed">{project.tagline[locale]}</p>

        {project.highlights ? (
          <ul className="flex flex-wrap gap-2">
            {project.highlights[locale].map((item, index) => (
              <li
                key={item}
                className={`rounded-md border-2 border-line px-2.5 py-0.5 text-xs font-bold text-[#141414] ${
                  ["bg-yellow", "bg-[#bfe3ff]", "bg-[#ffc7bd]"][index % 3]
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-col gap-4 pt-2">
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
    <li className="panel-sm grid gap-3 p-5 sm:grid-cols-[1fr_auto] sm:gap-6">
      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="comic-title text-2xl">{project.name}</span>
          <span className="font-mono text-xs font-semibold text-muted">{project.kind[locale]}</span>
        </p>
        <p className="mt-1">{project.tagline[locale]}</p>
        <p className="mt-2 font-mono text-xs text-muted">{project.stack.join(" / ")}</p>
      </div>
      <div className="sm:pt-1">
        <ProjectLinks project={project} locale={locale} />
      </div>
    </li>
  );
}
