import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/content/projects";
import { projects } from "@/content/projects";
import { getUi } from "@/content/ui";
import { type Locale, projectsPath } from "@/lib/i18n";

import { ArrowLeftIcon } from "./icons";
import { ProjectCard, ProjectLinks } from "./ProjectCard";
import { TagList } from "./Section";

export function ProjectsIndex({ locale }: { locale: Locale }) {
  const t = getUi(locale).projects;

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
      <h1 className="text-4xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{t.lead}</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:gap-12">
      <h2 className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-accent">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[1.02rem] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const t = getUi(locale).projects;
  const details = project.details;

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:py-16">
      <Link href={projectsPath(locale)} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeftIcon /> {t.back}
      </Link>

      <header className="mt-8 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {project.kind[locale]} · {project.year}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
        <p className="mt-4 text-xl leading-relaxed text-muted">{project.tagline[locale]}</p>
        <div className="mt-6">
          <ProjectLinks project={project} locale={locale} />
        </div>
      </header>

      {project.image ? (
        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-line">
          <Image
            src={project.image.src}
            alt={project.image.alt[locale]}
            fill
            priority
            sizes="(min-width: 1024px) 1000px, 100vw"
            className="object-cover object-top"
          />
        </div>
      ) : null}

      <div className="mt-12">
        {details ? (
          <>
            <Block title={t.problem}>
              <p className="max-w-2xl text-[1.05rem] leading-relaxed">{details.problem[locale]}</p>
            </Block>
            <Block title={t.built}>
              <Bullets items={details.built[locale]} />
            </Block>
            {details.results ? (
              <Block title={t.results}>
                <Bullets items={details.results[locale]} />
              </Block>
            ) : null}
          </>
        ) : null}
        <Block title={t.stack}>
          <TagList items={project.stack} />
        </Block>
      </div>
    </article>
  );
}
