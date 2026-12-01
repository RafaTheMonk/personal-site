"use client";

import { useRef } from "react";

import { pageIndexFromHash } from "@/lib/book";
import { coverEntrance } from "@/lib/cover-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { ease, introHoldMs, seconds } from "@/lib/motion";

import { BritosLogo } from "./BritosLogo";
import { SpeedLines } from "./Comic";

/**
 * Com menos que isso até a saída em CSS, o JavaScript não assume mais:
 * trocar de dono em cima da hora daria um tranco.
 */
const TAKEOVER_MARGIN_MS = 250;

/**
 * Quanto falta para a saída começar, pelo relógio da própria animação em CSS
 * (ela só começa quando o estilo chega, e numa rede lenta isso demora). O
 * horário fica guardado no elemento: se o React montar a tela de novo (no
 * modo de desenvolvimento ele monta duas vezes), a animação em CSS já foi
 * desligada e o relógio dela não existe mais.
 */
function msUntilExit(intro: HTMLElement): number | null {
  const saved = Number(intro.dataset.exitAt);
  if (saved) return saved - performance.now();
  const exit = intro.getAnimations().find((a) => a instanceof CSSAnimation && a.animationName === "intro-out");
  const elapsed = exit?.currentTime;
  if (typeof elapsed !== "number") return null;
  const remaining = introHoldMs - elapsed;
  intro.dataset.exitAt = String(performance.now() + remaining);
  return remaining;
}

/** Tira a marca do <html>: o CSS esconde a tela e ela não volta mais nesta visita. */
function finishIntro() {
  delete document.documentElement.dataset.intro;
}

/**
 * Saída da tela de entrada: o letreiro some, o fundo amarelo se desfaz e o
 * emblema voa girando até o logo do topo, que pousa com um tranquinho. Se a
 * página aberta é a capa, ela se monta quadro a quadro por baixo do fundo.
 */
function exitTimeline(intro: HTMLElement, logo: SVGSVGElement | null) {
  const emblem = intro.querySelector<SVGSVGElement>("[data-intro-emblem]");
  const backdrop = intro.querySelector("[data-intro-backdrop]");
  const fades = intro.querySelectorAll("[data-intro-fade]");

  intro.style.pointerEvents = "none";
  const tl = gsap.timeline({
    onComplete: () => {
      finishIntro();
      if (logo) {
        logo.style.transition = "";
        gsap.set(logo, { clearProps: "opacity,visibility,transform" });
      }
    },
  });

  tl.to(fades, { autoAlpha: 0, scale: 0.94, duration: seconds.fast, ease: ease.in }, 0).to(
    backdrop,
    { autoAlpha: 0, duration: seconds.base, ease: ease.out },
    seconds.fast * 0.6,
  );

  // a capa começa a se montar enquanto o fundo amarelo ainda está saindo
  const cover = document.querySelector('[data-page="cover"]');
  if (cover && pageIndexFromHash(window.location.hash) === 0) tl.add(coverEntrance(cover), 0.3);

  const to = logo?.getBoundingClientRect();
  if (!emblem || !logo || !to || to.width === 0) {
    // sem logo visível no topo, o emblema só some junto com o resto
    if (emblem) tl.to(emblem, { autoAlpha: 0, duration: seconds.fast, ease: ease.in }, 0);
    if (logo) tl.set(logo, { autoAlpha: 1 }, 0);
    return tl;
  }

  // a entrada em CSS (intro-pop) prende o transform; sai dela no estado final
  emblem.style.animation = "none";
  gsap.set(emblem, { opacity: 1 });
  const from = emblem.getBoundingClientRect();
  // o logo tem transição de hover no transform, que brigaria com o GSAP
  logo.style.transition = "none";

  const flight = seconds.slow + 0.13;
  tl.to(
    emblem,
    {
      x: to.left + to.width / 2 - (from.left + from.width / 2),
      y: to.top + to.height / 2 - (from.top + from.height / 2),
      scale: to.width / from.width,
      rotation: -360,
      duration: flight,
      ease: ease.travel,
    },
    0.05,
  )
    .set(emblem, { autoAlpha: 0 })
    .set(logo, { autoAlpha: 1 }, "<")
    .fromTo(logo, { scale: 1.35 }, { scale: 1, duration: seconds.base, ease: ease.pop }, "<");

  return tl;
}

/**
 * Tela de entrada com a marca. Quem decide se ela aparece é o script do
 * <head> (layout.tsx): só na home, uma vez por sessão e nunca para quem
 * pediu movimento reduzido.
 *
 * A entrada é em CSS, para funcionar antes do JavaScript. Se o JavaScript
 * chega antes da saída começar (contando pelo relógio da animação, não da
 * carga da página), ele assume a saída: emblema voando até o topo e capa
 * quadro a quadro. Se chega tarde, a saída em CSS segue sozinha. Nos dois
 * casos a marca do <html> sai no fim, para a tela não tocar de novo ao
 * voltar para a home por um link.
 */
export function Intro({ tagline }: { tagline: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP((_context, contextSafe) => {
    const intro = ref.current;
    if (!intro || !contextSafe || document.documentElement.dataset.intro !== "play") return;

    const remaining = msUntilExit(intro);
    // a saída em CSS já foi desligada por uma montagem anterior: o JavaScript é o único dono
    const cssOff = intro.style.animation !== "";

    // Chegou tarde: o CSS já está tirando a tela. Pular só acelera a saída dele.
    if (!cssOff && (remaining === null || remaining < TAKEOVER_MARGIN_MS)) {
      const skip = () => intro.classList.add("intro-skip");
      const onEnd = (event: AnimationEvent) => {
        if (event.target === intro && event.animationName === "intro-out") finishIntro();
      };
      intro.addEventListener("click", skip);
      intro.addEventListener("animationend", onEnd);
      window.addEventListener("keydown", skip, { once: true });
      return () => {
        intro.removeEventListener("click", skip);
        intro.removeEventListener("animationend", onEnd);
        window.removeEventListener("keydown", skip);
      };
    }

    // Chegou a tempo: o JavaScript assume a saída.
    intro.style.animation = "none";
    const logo = document.querySelector<SVGSVGElement>("[data-brand-emblem]");
    // o logo do topo fica escondido até o emblema pousar nele
    if (logo) gsap.set(logo, { autoAlpha: 0 });

    let leaving = false;
    const leave = contextSafe((fast: boolean) => {
      if (leaving) return;
      leaving = true;
      window.clearTimeout(timer);
      exitTimeline(intro, logo).timeScale(fast ? 1.6 : 1);
    });
    const timer = window.setTimeout(() => leave(false), Math.max(0, remaining ?? 0));
    const skip = () => leave(true);
    intro.addEventListener("click", skip);
    window.addEventListener("keydown", skip);

    return () => {
      window.clearTimeout(timer);
      intro.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
      // saiu da home no meio da saída (ex.: trocou de idioma): a entrada não volta
      if (leaving) finishIntro();
    };
  });

  return (
    <div ref={ref} id="intro" aria-hidden="true" className="fixed inset-0 z-[60] place-items-center overflow-hidden">
      {/* fundo, linhas e letreiro em camadas separadas: somem sem levar o emblema junto */}
      <div data-intro-backdrop className="halftone absolute inset-0 bg-[#ffd23f]" />
      <div data-intro-fade className="absolute inset-0 overflow-hidden">
        <SpeedLines className="intro-lines absolute left-1/2 top-1/2 size-[160vmax] max-w-none -translate-x-1/2 -translate-y-1/2 text-[#141414]" />
      </div>
      <div className="relative flex flex-col items-center gap-6 px-6">
        <BritosLogo animated className="text-[2.6rem] sm:text-[4.2rem] md:text-[5.6rem]" />
        <div data-intro-fade>
          <p className="intro-tagline rounded-full border-[3px] border-[#141414] bg-[#fffaf0] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#141414] shadow-[4px_4px_0_#141414] sm:text-sm">
            {tagline}
          </p>
        </div>
      </div>
    </div>
  );
}
