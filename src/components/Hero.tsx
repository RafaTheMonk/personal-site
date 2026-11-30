import Image from "next/image";

import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

import { GitHubIcon, LinkedInIcon } from "./icons";

export function Hero({ locale }: { locale: Locale }) {
  const t = getUi(locale);

  return (
    <section className="mx-auto max-w-5xl px-5 pb-16 pt-14 md:pb-20 md:pt-24">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-live" />
              </span>
              {profile.availability[locale]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{profile.location[locale]}</span>
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">{site.name}</h1>
          <p className="mt-3 text-xl text-muted sm:text-2xl">{profile.role[locale]}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.intro[locale]}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              {t.hero.projects}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent"
            >
              {t.hero.contact}
            </a>
            <span className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <a
                href={site.links.github}
                aria-label="GitHub"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-fg"
              >
                <GitHubIcon className="size-[1.1rem]" />
              </a>
              <a
                href={site.links.linkedin}
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-fg"
              >
                <LinkedInIcon className="size-[1.1rem]" />
              </a>
            </div>
          </div>
        </div>

        <Image
          src={site.avatar}
          alt={site.name}
          width={208}
          height={208}
          priority
          className="order-first size-28 rounded-3xl border border-line object-cover sm:size-36 md:order-none md:size-52"
        />
      </div>

      <ul className="mt-14 grid gap-3 sm:grid-cols-3">
        {profile.now.map((item) => (
          <li key={item.org} className="rounded-2xl border border-line bg-surface p-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">
              {t.now} · {item.org}
            </p>
            <p className="mt-2 font-medium">{item.role[locale]}</p>
            <p className="mt-1 text-sm text-muted">{item.detail[locale]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
