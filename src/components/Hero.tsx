import Image from "next/image";

import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

import { Burst, SpeedLines } from "./Comic";
import { GitHubIcon, LinkedInIcon } from "./icons";

/** Topo do site como capa de revista em quadrinhos. */
export function Hero({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  const year = new Date().getFullYear();

  return (
    <section className="px-5 pb-8 pt-8 md:pt-12">
      <div className="panel relative mx-auto max-w-6xl overflow-hidden">
        {/* faixa de cima da capa */}
        <div className="flex items-center justify-between gap-4 border-b-[3px] border-line bg-red px-4 py-2 text-[#fffaf0] md:px-6">
          <span className="comic-title hidden text-lg sm:inline md:text-xl">{t.comic.edition}</span>
          <span className="whitespace-nowrap font-mono text-xs font-bold uppercase tracking-wider">
            {t.comic.issue} · {year}
          </span>
        </div>

        <div className="relative grid gap-8 bg-yellow halftone px-5 pb-10 pt-8 text-on-color md:grid-cols-[1.15fr_0.85fr] md:px-10 md:pb-12 md:pt-10">
          <div className="relative z-10 min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#141414] bg-[#fffaf0] px-3 py-1 font-mono text-xs font-bold">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#1d9a55] opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-[#1d9a55]" />
              </span>
              {profile.availability[locale]} · {profile.location[locale]}
            </p>

            <h1 className="comic-title mt-5 text-[4.2rem] text-[#141414] [text-shadow:4px_4px_0_#fffaf0,7px_7px_0_#141414] sm:text-[6rem] md:text-[7.2rem]">
              {site.name}
            </h1>
            <p className="mt-3 max-w-xl text-lg font-bold uppercase tracking-wide md:text-xl">{profile.role[locale]}</p>

            <div className="balloon mt-8 max-w-xl px-6 py-5 text-[1.05rem] leading-relaxed">
              <p className="comic-title mb-1 text-2xl text-red">{t.comic.hello}</p>
              <p>{profile.intro[locale]}</p>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-3">
              <a href="#projects" className="comic-btn bg-[#141414] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#fffaf0]">
                {t.hero.projects}
              </a>
              <a href="#contact" className="comic-btn bg-[#fffaf0] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#141414]">
                {t.hero.contact}
              </a>
              <div className="flex items-center gap-3">
                <a href={site.links.github} aria-label="GitHub" className="comic-btn grid size-11 place-items-center bg-[#fffaf0] text-[#141414]">
                  <GitHubIcon className="size-5" />
                </a>
                <a href={site.links.linkedin} aria-label="LinkedIn" className="comic-btn grid size-11 place-items-center bg-[#fffaf0] text-[#141414]">
                  <LinkedInIcon className="size-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative order-first flex items-center justify-center md:order-none">
            <SpeedLines className="absolute size-[130%] max-w-none text-[#141414]" />
            <div className="relative rotate-2 border-[4px] border-[#141414] bg-[#fffaf0] p-2 shadow-[8px_8px_0_#141414]">
              <Image
                src={site.avatar}
                alt={site.name}
                width={320}
                height={320}
                priority
                className="size-44 object-cover sm:size-56 md:size-72"
              />
            </div>
            <Burst className="absolute -right-1 top-0 size-24 text-base md:right-2 md:size-32 md:text-xl" tone="red">
              {locale === "pt" ? "IA!" : "AI!"}
            </Burst>
          </div>
        </div>
      </div>

      {/* os três "agora" como uma tira de quadrinhos */}
      <ul className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-3">
        {profile.now.map((item, index) => (
          <li key={item.org} className={`panel-sm p-4 ${index === 1 ? "sm:-rotate-1" : "sm:rotate-1"}`}>
            <p className="caption text-sm">
              {t.now} · {item.org}
            </p>
            <p className="mt-3 text-lg font-bold">{item.role[locale]}</p>
            <p className="mt-1 text-sm text-muted">{item.detail[locale]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
