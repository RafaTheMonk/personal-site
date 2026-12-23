import Image from "next/image";
import Link from "next/link";

import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { formatSince } from "@/lib/dates";
import { cvPath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

import { Burst, SpeedLines } from "./Comic";
import { FileIcon, GitHubIcon, LinkedInIcon } from "./icons";

/**
 * Capa do livro. No computador tem que caber na tela sem rolar, por isso os
 * tamanhos acompanham a altura (vh) e os cartões "Agora" somem em tela baixa.
 *
 * Os data-cover (e as classes cover-lines e cover-burst) marcam o que entra
 * quadro a quadro depois da tela de entrada (src/lib/cover-motion.ts).
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getUi(locale);

  return (
    <section className="mx-auto flex max-w-6xl flex-col px-3 py-3 sm:px-5 md:h-full md:py-[2.2vh]">
      {/*
        Coluna flexível com min-h-min: em tela baixa demais o quadro cresce e a
        página rola, em vez de cortar os botões (o overflow-hidden é só para as
        linhas de movimento não vazarem pelos lados).
      */}
      <div data-cover="panel" className="panel relative flex w-full flex-col overflow-hidden md:min-h-min md:flex-1">
        {/* faixa de cima da capa */}
        <div data-cover="strip" className="flex items-center justify-between gap-4 halftone bg-[#b52c1b] px-4 py-2 text-[#faf6ec] md:px-6 short:py-1.5">
          <span className="comic-title text-lg md:text-xl">Brito&apos;s Software</span>
          <a href={site.links.github} className="whitespace-nowrap font-mono text-xs font-bold hover:underline">
            @RafaTheMonk
          </a>
        </div>

        <div className="relative grid flex-1 content-center gap-2 bg-yellow halftone px-4 py-4 text-on-color sm:gap-6 sm:px-5 md:grid-cols-[1.3fr_0.7fr] md:gap-8 md:px-10 md:py-[3vh] short:py-[1.2vh]">
          <div className="relative z-10 min-w-0">
            <p data-cover="badge" className="inline-flex items-center gap-2 rounded-full bg-[#faf6ec] px-3 py-1 shadow-(--sheet) font-mono text-xs font-bold">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#1d9a55] opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-[#1d9a55]" />
              </span>
              {profile.availability[locale]}
            </p>

            <h1 data-cover="title" className="comic-title mt-2 text-[3rem] ink text-[#1f1b16] sm:text-[5rem] md:mt-[2vh] md:text-[clamp(3.5rem,10.5vh,7rem)] short:mt-[1.2vh] short:text-[clamp(3.25rem,9vh,7rem)]">
              {site.name}
            </h1>
            <p data-cover="role" className="mt-1 max-w-xl md:max-w-2xl text-sm font-bold uppercase sm:text-base tracking-wide md:mt-[1vh] md:text-[clamp(1rem,2.3vh,1.25rem)]">{profile.role[locale]}</p>

            <div data-cover="balloon" className="balloon mt-4 max-w-xl px-4 py-3 text-[0.9rem] leading-snug sm:mt-6 sm:px-5 sm:py-4 sm:text-[0.98rem] sm:leading-relaxed md:mt-[2.6vh] md:px-6 md:py-[1.8vh] md:text-[clamp(0.95rem,2vh,1.05rem)] short:mt-[1.4vh] short:py-[1.2vh]">
              <p className="comic-title mb-1 text-xl text-red md:text-2xl short:mb-0.5 short:text-xl">{t.comic.hello}</p>
              <p>{profile.intro[locale]}</p>
            </div>

            <div data-cover="actions" className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3 md:mt-[4.2vh] short:mt-[2vh]">
              <a href="#projects" className="comic-btn bg-[#1f1b16] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[#faf6ec] sm:px-6 sm:py-3 sm:text-sm short:py-2.5">
                {t.hero.projects}
              </a>
              <a href="#contact" className="comic-btn bg-[#faf6ec] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[#141414] sm:px-6 sm:py-3 sm:text-sm short:py-2.5">
                {t.hero.contact}
              </a>
              <Link
                href={cvPath(locale)}
                className="comic-btn inline-flex items-center gap-1.5 bg-[#faf6ec] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[#141414] sm:px-5 sm:py-3 sm:text-sm short:py-2.5"
              >
                <FileIcon /> {t.hero.cv}
              </Link>
              <div className="flex items-center gap-3">
                <a href={site.links.github} aria-label="GitHub" className="comic-btn grid size-10 place-items-center bg-[#faf6ec] text-[#141414] sm:size-11">
                  <GitHubIcon className="size-5" />
                </a>
                <a href={site.links.linkedin} aria-label="LinkedIn" className="comic-btn grid size-10 place-items-center bg-[#faf6ec] text-[#141414] sm:size-11">
                  <LinkedInIcon className="size-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative order-first flex items-center justify-center md:order-none">
            <SpeedLines className="cover-lines absolute size-[130%] max-w-none text-[#1f1b16] opacity-15" />
            <div data-cover="photo" className="paper relative rotate-2 bg-[#faf6ec] p-2.5 pb-7 shadow-(--sheet-up) max-sm:p-1.5 max-sm:pb-3">
              <span aria-hidden="true" className="tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 max-sm:-top-2 max-sm:h-3.5 max-sm:w-12" />
              <Image
                src={site.avatar}
                alt={site.name}
                width={320}
                height={320}
                priority
                className="size-20 object-cover sm:size-44 md:size-[clamp(9rem,31vh,18rem)]"
              />
            </div>
            <Burst className="cover-burst absolute right-3 -top-1 size-12 text-xs sm:-right-1 sm:top-0 sm:size-20 sm:text-sm md:right-2 md:size-[clamp(5.5rem,13vh,8rem)] md:text-lg" tone="red">
              {locale === "pt" ? "IA!" : "AI!"}
            </Burst>
          </div>
        </div>
      </div>

      {/*
        Cargo, empresa e desde quando, sempre visíveis: é o que o recrutador
        olha primeiro. No celular a faixa rola de lado numa linha só.
      */}
      <ul data-cover="now" className="no-scrollbar mt-2.5 flex w-full shrink-0 gap-3 overflow-x-auto pb-1 md:mt-[2vh] md:grid md:grid-cols-3 md:overflow-visible md:pb-0 short:mt-[1.4vh]">
        {profile.now.map((item) => (
          <li key={item.org} className="panel-sm flex min-w-[15.5rem] shrink-0 flex-col px-3.5 py-1.5 md:min-w-0 md:py-2 short:py-1">
            <p className="flex items-baseline justify-between gap-3">
              <span className="comic-title text-lg md:text-xl">{item.org}</span>
              <span className="font-mono text-[0.7rem] font-bold uppercase text-muted">{formatSince(item.start, locale)}</span>
            </p>
            <p className="text-sm font-semibold leading-snug">{item.role[locale]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
