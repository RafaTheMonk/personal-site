import Link from "next/link";

import { aiPractice } from "@/content/practice";
import { skillAreas } from "@/content/skills";
import { getUi } from "@/content/ui";
import { localizeHref, type Locale } from "@/lib/i18n";

import { ArrowUpRightIcon } from "./icons";

/** Link de prova: interno abre no site, externo abre em outra aba com a setinha. */
function ProofLink({ href, children, locale }: { href: string; children: React.ReactNode; locale: Locale }) {
  const external = href.startsWith("http");
  const className = "inline-flex items-start gap-1 font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
        <ArrowUpRightIcon className="mt-1 size-3.5" />
      </a>
    );
  }
  return (
    <Link href={localizeHref(locale, href)} className={className}>
      {children}
    </Link>
  );
}

/** As três áreas, cada uma com as competências e onde elas aparecem de verdade. */
export function SkillsProof({ locale }: { locale: Locale }) {
  const t = getUi(locale).proof;

  return (
    <div>
      <h3 className="comic-title mb-5 text-3xl">{t.title}</h3>
      <ul className="grid gap-6 lg:grid-cols-3">
        {skillAreas.map((area) => (
          <li key={area.id} className="panel-sm flex flex-col p-5">
            <p className="caption self-start text-base">{area.title[locale]}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {area.skills[locale].map((skill) => (
                <li key={skill} className="rounded-md border-2 border-line bg-surface px-2 py-0.5 text-xs font-bold">
                  {skill}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-xs font-bold uppercase tracking-wider text-muted">{t.where}</p>
            <ul className="mt-2 space-y-2 text-sm">
              {area.evidence.map((item) => (
                <li key={item.href + item.label.pt}>
                  <ProofLink href={item.href} locale={locale}>
                    {item.label[locale]}
                  </ProofLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Como eu uso IA: práticas de verificação, com o caso real e o artigo. */
export function AiPractice({ locale }: { locale: Locale }) {
  return (
    <div className="panel p-6 md:p-8">
      <h3 className="comic-title text-3xl">{aiPractice.title[locale]}</h3>
      <ol className="mt-5 space-y-3 leading-relaxed">
        {aiPractice.points[locale].map((point, index) => (
          <li key={point} className="grid grid-cols-[2rem_1fr] gap-2">
            <span className="comic-title grid size-7 place-items-center rounded-full border-2 border-line bg-yellow text-sm text-on-color">
              {index + 1}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm">
        <ProofLink href={aiPractice.article.href} locale={locale}>
          {aiPractice.article.label[locale]}
        </ProofLink>
      </p>
    </div>
  );
}
