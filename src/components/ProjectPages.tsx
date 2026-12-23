import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/content/projects";
import { projects } from "@/content/projects";
import { getUi } from "@/content/ui";
import { homePath, type Locale } from "@/lib/i18n";

import { ArrowLeftIcon } from "./icons";
import { ProjectCard, ProjectLinks } from "./ProjectCard";
import { TagList } from "./Section";

export function ProjectsIndex({ locale }: { locale: Locale }) {
  const t = getUi(locale).projects;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <h1 className="comic-title text-6xl md:text-7xl">{t.title}</h1>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} locale={locale} number={index + 1} />
        ))}
      </div>
    </div>
  );
}

/** Cada parte da página do projeto é um quadro com legenda. */
function Block({ title, children, tone = "yellow" }: { title: string; children: React.ReactNode; tone?: "yellow" | "blue" }) {
  return (
    <section className="panel relative p-6 pt-9 md:p-8 md:pt-10">
      <h2
        className={`caption absolute -top-4 left-5 -rotate-2 text-lg ${tone === "blue" ? "bg-blue! text-[#fffaf0]!" : ""}`}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-[1.02rem] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="relative pl-6 before:absolute before:left-0 before:top-[0.5em] before:size-2.5 before:rotate-45 before:border-2 before:border-line before:bg-red">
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
    <article className="mx-auto max-w-6xl px-5 py-10 md:py-14">
      {/* volta para a página de projetos do livro da home */}
      <Link href={`${homePath(locale)}#projects`} className="comic-btn inline-flex items-center gap-2 bg-surface px-4 py-2 text-sm font-bold">
        <ArrowLeftIcon /> {t.back}
      </Link>

      <header className="panel mt-8 overflow-hidden">
        <div className="halftone bg-yellow px-6 py-8 text-[#141414] md:px-10 md:py-10">
          <p className="font-mono text-xs font-bold uppercase tracking-wider">
            {project.kind[locale]} · {project.year}
          </p>
          <h1 className="comic-title mt-3 text-6xl [text-shadow:3px_3px_0_#fffaf0,6px_6px_0_#141414] md:text-8xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-semibold leading-relaxed">{project.tagline[locale]}</p>
          <div className="mt-6">
            <ProjectLinks project={project} locale={locale} />
          </div>
        </div>
        {project.video ? (
          <figure className="border-t-[3px] border-line">
            {/* sem som e sem tocar sozinho: quem quiser ver aperta o play */}
            <video
              src={project.video.src}
              poster={project.image?.src}
              controls
              muted
              playsInline
              preload="none"
              aria-label={project.video.caption[locale]}
              className="block aspect-video w-full bg-black object-cover object-top"
            />
            <figcaption className="border-t-[3px] border-line px-6 py-3 text-sm font-semibold md:px-10">
              {project.video.caption[locale]}
            </figcaption>
          </figure>
        ) : project.image ? (
          <div className="relative aspect-[16/9] border-t-[3px] border-line">
            <Image
              src={project.image.src}
              alt={project.image.alt[locale]}
              fill
              priority
              sizes="(min-width: 1152px) 1100px, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : null}
      </header>

      <div className="mt-14 grid gap-12">
        {details ? (
          <>
            <Block title={t.problem}>
              <p className="max-w-3xl text-[1.05rem] leading-relaxed">{details.problem[locale]}</p>
            </Block>
            <Block title={t.built} tone="blue">
              <Bullets items={details.built[locale]} />
            </Block>
            {details.decisions ? (
              <Block title={t.decisions}>
                <dl className="grid gap-6 text-[1.02rem] leading-relaxed">
                  {details.decisions[locale].map((item) => (
                    <div key={item.title} className="max-w-3xl">
                      <dt className="text-lg font-bold">{item.title}</dt>
                      <dd className="mt-1">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </Block>
            ) : null}
            {details.results ? (
              <Block title={t.results}>
                <Bullets items={details.results[locale]} />
              </Block>
            ) : null}
          </>
        ) : null}
        <Block title={t.stack} tone="blue">
          <TagList items={project.stack} />
        </Block>
      </div>
    </article>
  );
}
