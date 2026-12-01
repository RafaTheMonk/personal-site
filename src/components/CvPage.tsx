import { getUi } from "@/content/ui";
import { cvSources } from "@/lib/cv";
import { formatMonth, formatPeriod } from "@/lib/dates";
import { cvPdfPath, type Locale, projectsPath } from "@/lib/i18n";
import { site } from "@/lib/site";

import { FileIcon } from "./icons";

/** "https://github.com/RafaTheMonk" vira "github.com/RafaTheMonk": no papel o link tem que ser legível. */
function bare(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="comic-title mb-3 border-b-[2.5px] border-line pb-1 text-2xl text-red print:mb-2 print:text-xl">
      {children}
    </h2>
  );
}

/**
 * Currículo numa página só, gerado do mesmo conteúdo do site. Na tela fica
 * num quadro de HQ; na impressão (e no PDF) vira papel branco e sóbrio, sem
 * cabeçalho, rodapé nem retícula (regras @media print no globals.css).
 */
export function CvPage({ locale }: { locale: Locale }) {
  const t = getUi(locale).cv;
  const { profile, experience, projects, awards, skills, education, certificates, communities, languages } = cvSources;
  const allProjects = `${site.url}${projectsPath(locale)}`;

  return (
    <div className="cv mx-auto max-w-4xl px-4 py-8 sm:px-5 md:py-12 print:max-w-none print:p-0">
      <div className="no-print mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          href={cvPdfPath(locale)}
          download
          className="comic-btn inline-flex items-center gap-2 bg-yellow px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-on-color"
        >
          <FileIcon /> {t.download}
        </a>
        <p className="text-sm text-muted">{t.note}</p>
      </div>

      <article className="cv-sheet panel space-y-7 p-5 sm:p-8 md:p-10 print:space-y-4">
        <header>
          <h1 className="comic-title text-5xl print:text-4xl">{cvSources.name}</h1>
          <p className="mt-1 font-bold uppercase tracking-wide">{profile.role[locale]}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm print:mt-2 print:text-xs">
            <li>{profile.location[locale]}</li>
            <li>
              <a href={`mailto:${cvSources.email}`} className="underline decoration-red underline-offset-2">
                {cvSources.email}
              </a>
            </li>
            <li>
              <a href={cvSources.links.linkedin}>{bare(cvSources.links.linkedin)}</a>
            </li>
            <li>
              <a href={cvSources.links.github}>{bare(cvSources.links.github)}</a>
            </li>
            <li>
              <a href={site.url}>{bare(site.url)}</a>
            </li>
          </ul>
        </header>

        <section>
          <Heading>{t.summary}</Heading>
          <div className="space-y-2 leading-relaxed">
            {profile.about[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <Heading>{t.experience}</Heading>
          <ol className="space-y-4 print:space-y-3">
            {experience.map((job) => (
              <li key={`${job.org.pt}-${job.start}`} className="cv-item">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-bold">
                    {job.role[locale]} <span className="text-red">· {job.org[locale]}</span>
                  </p>
                  <p className="font-mono text-xs font-semibold text-muted">
                    {formatPeriod(job.start, job.end, locale)} · {job.place[locale]}
                  </p>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-blue">
                  {job.points[locale].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.stack?.length ? <p className="mt-1 font-mono text-xs text-muted">{job.stack.join(" · ")}</p> : null}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <Heading>{t.projects}</Heading>
          <ul className="space-y-3 print:space-y-2">
            {projects.map((project) => (
              <li key={project.slug} className="cv-item">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-bold">
                    {project.name} <span className="font-normal text-muted">· {project.kind[locale]}</span>
                  </p>
                  <p className="font-mono text-xs font-semibold text-muted">{project.year}</p>
                </div>
                <p>{project.tagline[locale]}</p>
                {project.highlights ? <p className="text-sm">{project.highlights[locale].join(" · ")}</p> : null}
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {project.stack.join(" · ")}
                  {[project.links?.site, project.links?.code].filter(Boolean).map((href) => (
                    <span key={href}>
                      {" · "}
                      <a href={href} className="underline underline-offset-2">
                        {bare(href as string)}
                      </a>
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            {t.moreProjects}{" "}
            <a href={allProjects} className="font-semibold underline decoration-red underline-offset-2">
              {bare(allProjects)}
            </a>
          </p>
        </section>

        <div className="grid gap-7 md:grid-cols-2 print:grid-cols-2 print:gap-5">
          <section>
            <Heading>{t.awards}</Heading>
            <ul className="space-y-2">
              {awards.map((award) => (
                <li key={award.title.pt} className="cv-item">
                  <p className="font-bold">{award.title[locale]}</p>
                  <p className="text-sm">
                    {award.by} · {formatMonth(award.date, locale)}
                  </p>
                  <p className="text-sm text-muted">{award.note[locale]}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>{t.skills}</Heading>
            <ul className="space-y-2">
              {skills.map((area) => (
                <li key={area.title.pt} className="cv-item">
                  <p className="font-bold">{area.title[locale]}</p>
                  <p className="text-sm">{area.skills[locale].join(" · ")}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>{t.education}</Heading>
            <ul className="space-y-2">
              {education.map((item) => (
                <li key={item.school} className="cv-item">
                  <p className="font-bold">{item.course[locale]}</p>
                  <p className="text-sm">
                    {item.school} · {formatPeriod(item.start, item.end, locale)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>{t.certificates}</Heading>
            <ul className="space-y-1 text-sm">
              {certificates.map((cert) => (
                <li key={cert.href}>
                  <a href={cert.href} className="underline underline-offset-2">
                    {cert.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>{t.communities}</Heading>
            <ul className="space-y-1 text-sm">
              {communities.map((item) => (
                <li key={item.name}>
                  <span className="font-bold">{item.name}</span> · {item.role[locale]}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>{t.languages}</Heading>
            <p className="text-sm">{languages[locale].join(" · ")}</p>
          </section>
        </div>
      </article>
    </div>
  );
}
