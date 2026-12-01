import Image from "next/image";

import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

import { Burst, SpeedLines } from "./Comic";
import { GitHubIcon, LinkedInIcon } from "./icons";

/**
 * Capa do livro. No computador tem que caber na tela sem rolar, por isso os
 * tamanhos acompanham a altura (vh) e os cartões "Agora" somem em tela baixa.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getUi(locale);

  return (
    <section className="mx-auto flex max-w-6xl flex-col px-3 py-3 sm:px-5 md:h-full md:py-[2.2vh]">
      <div className="panel relative w-full overflow-hidden md:min-h-0 md:flex-1">
        {/* faixa de cima da capa */}
        <div className="flex items-center justify-between gap-4 border-b-[3px] border-line bg-red px-4 py-2 text-[#fffaf0] md:px-6">
          <span className="comic-title text-lg md:text-xl">Brito&apos;s Software</span>
          <a href={site.links.github} className="whitespace-nowrap font-mono text-xs font-bold hover:underline">
            @RafaTheMonk
          </a>
        </div>

        <div className="relative grid h-full content-center gap-3 bg-yellow halftone px-4 py-4 text-on-color sm:gap-6 sm:px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:px-10 md:py-[3vh]">
          <div className="relative z-10 min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#141414] bg-[#fffaf0] px-3 py-1 font-mono text-xs font-bold">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#1d9a55] opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-[#1d9a55]" />
              </span>
              {profile.availability[locale]} · {profile.location[locale]}
            </p>

            <h1 className="comic-title mt-3 text-[3rem] text-[#141414] [text-shadow:4px_4px_0_#fffaf0,7px_7px_0_#141414] sm:text-[5rem] md:mt-[2vh] md:text-[clamp(3.5rem,10.5vh,7rem)]">
              {site.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm font-bold uppercase sm:text-base tracking-wide md:mt-[1vh] md:text-[clamp(1rem,2.3vh,1.25rem)]">{profile.role[locale]}</p>

            <div className="balloon mt-4 max-w-xl px-4 py-3 text-[0.9rem] leading-snug sm:mt-6 sm:px-5 sm:py-4 sm:text-[0.98rem] sm:leading-relaxed md:mt-[2.6vh] md:px-6 md:py-[1.8vh] md:text-[clamp(0.95rem,2vh,1.05rem)]">
              <p className="comic-title mb-1 text-xl text-red md:text-2xl">{t.comic.hello}</p>
              <p>{profile.intro[locale]}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3 md:mt-[4.2vh]">
              <a href="#projects" className="comic-btn bg-[#141414] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[#fffaf0] sm:px-6 sm:py-3 sm:text-sm">
                {t.hero.projects}
              </a>
              <a href="#contact" className="comic-btn bg-[#fffaf0] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[#141414] sm:px-6 sm:py-3 sm:text-sm">
                {t.hero.contact}
              </a>
              <div className="flex items-center gap-3">
                <a href={site.links.github} aria-label="GitHub" className="comic-btn grid size-10 place-items-center bg-[#fffaf0] text-[#141414] sm:size-11">
                  <GitHubIcon className="size-5" />
                </a>
                <a href={site.links.linkedin} aria-label="LinkedIn" className="comic-btn grid size-10 place-items-center bg-[#fffaf0] text-[#141414] sm:size-11">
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
                className="size-24 object-cover sm:size-44 md:size-[clamp(9rem,31vh,18rem)]"
              />
            </div>
            <Burst className="absolute right-[10%] -top-1 size-12 text-xs sm:-right-1 sm:top-0 sm:size-20 sm:text-sm md:right-2 md:size-[clamp(5.5rem,13vh,8rem)] md:text-lg" tone="red">
              {locale === "pt" ? "IA!" : "AI!"}
            </Burst>
          </div>
        </div>
      </div>

      {/* os três "agora" como uma tira; somem em tela baixa e no celular (estão em Experiência) */}
      <ul className="mt-[2.2vh] hidden w-full shrink-0 gap-4 md:grid md:grid-cols-3 [@media(max-height:820px)]:hidden">
        {profile.now.map((item, index) => (
          <li key={item.org} className={`panel-sm px-4 py-3 ${index === 1 ? "-rotate-1" : "rotate-1"}`}>
            <p className="caption text-sm">
              {t.now} · {item.org}
            </p>
            <p className="mt-2 font-bold">{item.role[locale]}</p>
            <p className="mt-1 text-sm text-muted">{item.detail[locale]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
