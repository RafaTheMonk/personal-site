import Link from "next/link";

import { experience } from "@/content/experience";
import { awards, certificates, communities, education, languages, writing } from "@/content/more";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { getUi } from "@/content/ui";
import { formatMonth, formatPeriod } from "@/lib/dates";
import { type Locale, projectsPath } from "@/lib/i18n";

import { ContactForm } from "./ContactForm";
import { Hero } from "./Hero";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { ProjectCard, ProjectRow } from "./ProjectCard";
import { Section, TagList } from "./Section";
import { site } from "@/lib/site";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <>
      <Hero locale={locale} />

      <Section id="about" title={t.about}>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {profile.about[locale].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="projects" title={t.projects.title} lead={t.projects.lead}>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>

        <h3 className="mb-6 mt-14 font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.projects.more}</h3>
        <ul>
          {others.map((project) => (
            <ProjectRow key={project.slug} project={project} locale={locale} />
          ))}
        </ul>
        <p className="mt-8">
          <Link href={projectsPath(locale)} className="text-accent underline-offset-4 hover:underline">
            {t.projects.all}
          </Link>
        </p>
      </Section>

      <Section id="experience" title={t.experience.title} lead={t.experience.lead}>
        <ol className="space-y-10">
          {experience.map((job) => (
            <li key={`${job.org.pt}-${job.start}`} className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <p className="flex items-center gap-2 self-start font-mono text-xs text-muted sm:pt-1">
                {!job.end ? <span className="size-1.5 rounded-full bg-live" aria-hidden="true" /> : null}
                {formatPeriod(job.start, job.end, locale)}
              </p>
              <div>
                <h3 className="font-semibold">
                  {job.role[locale]} <span className="font-normal text-muted">· {job.org[locale]}</span>
                </h3>
                <p className="text-sm text-muted">{job.place[locale]}</p>
                <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed">
                  {job.points[locale].map((point) => (
                    <li key={point} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-muted/60">
                      {point}
                    </li>
                  ))}
                </ul>
                {job.stack ? (
                  <div className="mt-3">
                    <TagList items={job.stack} />
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="awards" title={t.awards.title}>
        <ul className="divide-y divide-line">
          {awards.map((award) => (
            <li key={award.title.pt} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <p className="font-mono text-xs text-muted sm:pt-1">{formatMonth(award.date, locale)}</p>
              <div>
                <p className="font-medium">{award.title[locale]}</p>
                <p className="text-sm text-muted">
                  {award.by} · {award.note[locale]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="writing" title={t.writing.title} lead={t.writing.lead}>
        {t.writing.note ? <p className="-mt-5 mb-6 text-sm text-muted">{t.writing.note}</p> : null}
        <ul className="divide-y divide-line">
          {writing.map((article) => (
            <li key={article.url}>
              <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr_auto] sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-xs text-muted">{article.topic[locale]}</span>
                <span className="font-medium transition-colors group-hover:text-accent">{article.title}</span>
                <ArrowUpRightIcon className="hidden size-4 text-muted group-hover:text-accent sm:block" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title={t.education.title}>
        <div className="grid gap-10 sm:grid-cols-2">
          <ul className="space-y-5">
            {education.map((item) => (
              <li key={item.school}>
                <p className="font-medium">{item.course[locale]}</p>
                <p className="text-sm text-muted">{item.school}</p>
                <p className="mt-1 font-mono text-xs text-muted">{formatPeriod(item.start, item.end, locale)}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-6">
            <div>
              <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.education.certificates}</h3>
              <TagList items={certificates} />
            </div>
            <div>
              <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.education.communities}</h3>
              <ul className="space-y-1.5 text-sm">
                {communities.map((item) => (
                  <li key={item.name}>
                    <span className="font-medium">{item.name}</span>{" "}
                    <span className="text-muted">· {item.role[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.education.languages}</h3>
              <p className="text-sm">{languages[locale].join(" · ")}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" title={t.contact.title} lead={t.contact.lead}>
        <div className="grid gap-10 md:grid-cols-[1fr_14rem]">
          <ContactForm t={t.contact} />
          <div className="space-y-3 text-sm">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.contact.elsewhere}</p>
            <a href={site.links.linkedin} className="flex items-center gap-2 hover:text-accent">
              <LinkedInIcon /> LinkedIn
            </a>
            <a href={site.links.github} className="flex items-center gap-2 hover:text-accent">
              <GitHubIcon /> GitHub
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
