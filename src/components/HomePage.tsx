import Link from "next/link";

import { experience } from "@/content/experience";
import { awards, certificates, communities, education, languages, writing } from "@/content/more";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { getUi } from "@/content/ui";
import { formatDay, formatMonth, formatPeriod } from "@/lib/dates";
import { articlePath, cvPath, type Locale, projectsPath } from "@/lib/i18n";
import { site } from "@/lib/site";

import { Book } from "./Book";
import { AiPractice, SkillsProof } from "./Proof";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import { Footer } from "./SiteShell";
import { ArrowUpRightIcon, FileIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { ProjectCard, ProjectRow } from "./ProjectCard";
import { Section, TagList } from "./Section";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  const labels = [
    t.book.cover,
    t.about,
    t.projects.title,
    t.experience.title,
    t.awards.title,
    t.writing.title,
    t.education.title,
    t.contact.title,
  ];

  const pages = [
      <Hero key="cover" locale={locale} />,

      <Section key="about" id="about" title={t.about}>
        <div className="grid gap-12">
          <div className="panel max-w-3xl space-y-5 p-6 text-lg leading-relaxed md:p-8">
            {profile.about[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <SkillsProof locale={locale} />
          <div className="max-w-3xl">
            <AiPractice locale={locale} />
          </div>
        </div>
      </Section>,

      <Section key="projects" id="projects" title={t.projects.title}>
        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} locale={locale} number={index + 1} />
          ))}
        </div>

        <h3 className="comic-title mb-5 mt-16 text-3xl">{t.projects.more}</h3>
        <ul className="grid gap-4">
          {others.map((project) => (
            <ProjectRow key={project.slug} project={project} locale={locale} />
          ))}
        </ul>
        <p className="mt-8">
          <Link
            href={projectsPath(locale)}
            className="comic-btn inline-block bg-yellow px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-on-color"
          >
            {t.projects.all}
          </Link>
        </p>
      </Section>,

      <Section key="experience" id="experience" title={t.experience.title}>
        <ol className="grid gap-6">
          {experience.map((job) => (
            <li key={`${job.org.pt}-${job.start}`} className="panel-sm grid gap-3 p-5 md:grid-cols-[11rem_1fr] md:gap-8 md:p-6">
              <div className="self-start">
                <p className={`caption text-sm ${job.end ? "bg-surface-2! text-fg!" : ""}`}>
                  {formatPeriod(job.start, job.end, locale)}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold">{job.role[locale]}</h3>
                <p className="font-semibold text-red">{job.org[locale]}</p>
                <p className="text-sm text-muted">{job.place[locale]}</p>
                <ul className="mt-3 space-y-1.5 leading-relaxed">
                  {job.points[locale].map((point) => (
                    <li key={point} className="relative pl-5 before:absolute before:left-0 before:top-[0.55em] before:size-2 before:rotate-45 before:bg-blue">
                      {point}
                    </li>
                  ))}
                </ul>
                {job.stack ? (
                  <div className="mt-4">
                    <TagList items={job.stack} />
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>,

      <Section
        key="awards"
        id="awards"
       
        title={t.awards.title}
      >
        <ul className="grid gap-5 md:grid-cols-3">
          {awards.map((award, index) => (
            <li key={award.title.pt} className={`panel-sm p-5 ${index % 2 ? "md:rotate-1" : "md:-rotate-1"}`}>
              <p className="caption text-sm">{formatMonth(award.date, locale)}</p>
              <p className="comic-title mt-3 text-2xl">{award.title[locale]}</p>
              <p className="mt-2 text-sm font-semibold">{award.by}</p>
              <p className="text-sm text-muted">{award.note[locale]}</p>
            </li>
          ))}
        </ul>
      </Section>,

      <Section key="writing" id="writing" title={t.writing.title}>
        {t.writing.note ? <p className="-mt-2 mb-6 text-sm font-semibold text-muted">{t.writing.note}</p> : null}
        <ul className="panel divide-y-[2.5px] divide-line overflow-hidden">
          {writing.map((article) => (
            <li key={article.slug}>
              <Link
                href={articlePath(locale, article.slug)}
                className="group grid gap-1 px-5 py-4 transition-colors hover:bg-yellow hover:text-on-color sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-xs font-bold uppercase text-red group-hover:text-on-color">
                  {article.topic[locale]}
                </span>
                <span className="font-semibold">{article.title}</span>
                <span className="font-mono text-xs text-muted group-hover:text-on-color">{formatDay(article.date, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>,

      <Section key="education" id="education" title={t.education.title}>
        <div className="grid gap-6 md:grid-cols-2">
          <ul className="panel-sm space-y-5 p-6">
            {education.map((item) => (
              <li key={item.school}>
                <p className="text-lg font-bold">{item.course[locale]}</p>
                <p className="text-sm">{item.school}</p>
                <p className="mt-1 font-mono text-xs font-semibold text-muted">{formatPeriod(item.start, item.end, locale)}</p>
              </li>
            ))}
          </ul>
          <div className="panel-sm space-y-6 p-6">
            <div>
              <h3 className="comic-title mb-2 text-xl">{t.education.certificates}</h3>
              <ul className="flex flex-wrap gap-2">
                {certificates.map((cert) => (
                  <li key={cert.href}>
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className="comic-btn inline-flex items-center gap-1 bg-surface px-3 py-1 text-xs font-bold"
                    >
                      {cert.name}
                      <ArrowUpRightIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="comic-title mb-2 text-xl">{t.education.communities}</h3>
              <ul className="space-y-1.5 text-sm">
                {communities.map((item) => (
                  <li key={item.name}>
                    <span className="font-bold">{item.name}</span> <span className="text-muted">· {item.role[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="comic-title mb-2 text-xl">{t.education.languages}</h3>
              <p className="text-sm">{languages[locale].join(" · ")}</p>
            </div>
          </div>
        </div>
      </Section>,

      <div key="contact">
        <Section id="contact" title={t.contact.title}>
          <div className="grid gap-8 md:grid-cols-[1fr_16rem]">
            <div className="panel p-6 md:p-8">
              <p className="balloon mb-10 inline-block px-5 py-3 text-lg font-semibold">
                <span className="comic-title text-2xl text-red">{t.comic.contactBalloon}</span>
              </p>
              <ContactForm t={t.contact} />
            </div>
            <div className="panel-sm h-fit space-y-3 p-5 text-sm font-semibold">
              <p className="caption text-sm">{t.contact.elsewhere}</p>
              <CopyEmail email={site.email} copy={t.contact.copyEmail} copied={t.contact.copied} />
              <a href={site.links.linkedin} className="flex items-center gap-2 hover:text-red">
                <LinkedInIcon /> LinkedIn
              </a>
              <a href={site.links.github} className="flex items-center gap-2 hover:text-red">
                <GitHubIcon /> GitHub
              </a>
              <Link href={cvPath(locale)} className="flex items-center gap-2 hover:text-red">
                <FileIcon /> {t.nav.cv}
              </Link>
            </div>
          </div>
        </Section>
        <Footer locale={locale} />
      </div>
  ];

  return (
    <>
      {/* Sem JavaScript, o livro vira uma página comprida normal. */}
      <noscript>
        <style>{`.book-shell{height:auto!important;overflow:visible!important}.book{overflow:visible!important}.book-page{position:static!important;visibility:visible!important;overflow:visible!important}.book-tabs,.book-pager{display:none!important}.book-scroll{height:auto!important;overflow:visible!important}`}</style>
      </noscript>
      <Intro tagline={site.name} />
      <Book pages={pages} labels={labels} t={t.book} />
    </>
  );
}
