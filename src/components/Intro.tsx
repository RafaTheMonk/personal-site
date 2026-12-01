"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { duration, introHoldMs } from "@/lib/motion";

import { BritosLogo } from "./BritosLogo";
import { SpeedLines } from "./Comic";

/** Depois disso a tela de entrada da primeira carga já acabou. */
const INTRO_OVER_MS = introHoldMs + duration.base;

/** Tira a marca do <html>: o CSS esconde a tela e ela não volta mais nesta visita. */
function finishIntro() {
  delete document.documentElement.dataset.intro;
}

/**
 * Tela de entrada com a marca. Quem decide se ela aparece é o script do
 * <head> (layout.tsx): só na home, uma vez por sessão e nunca para quem
 * pediu movimento reduzido. A animação é toda em CSS; aqui só tem o "pular"
 * e o fim, que apaga a marca para a tela não tocar de novo quando a pessoa
 * volta para a home por um link do próprio site.
 */
export function Intro({ tagline }: { tagline: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [skipped, setSkipped] = useState(false);

  // Voltou para a home sem recarregar: a entrada já passou, some antes de pintar.
  useLayoutEffect(() => {
    if (document.documentElement.dataset.intro === "play" && performance.now() > INTRO_OVER_MS) finishIntro();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || document.documentElement.dataset.intro !== "play") return;
    const skip = () => setSkipped(true);
    const onEnd = (event: AnimationEvent) => {
      if (event.target === el && event.animationName === "intro-out") finishIntro();
    };
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("animationend", onEnd);
    return () => {
      window.removeEventListener("keydown", skip);
      el.removeEventListener("animationend", onEnd);
    };
  }, []);

  return (
    <div
      ref={ref}
      id="intro"
      aria-hidden="true"
      onClick={() => setSkipped(true)}
      className={`halftone fixed inset-0 z-[60] place-items-center overflow-hidden bg-[#ffd23f] ${skipped ? "intro-skip" : ""}`}
    >
      <SpeedLines className="intro-lines absolute size-[160vmax] max-w-none text-[#141414]" />
      <div className="relative flex flex-col items-center gap-6 px-6">
        <BritosLogo animated className="text-[2.6rem] sm:text-[4.2rem] md:text-[5.6rem]" />
        <p className="intro-tagline rounded-full border-[3px] border-[#141414] bg-[#fffaf0] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#141414] shadow-[4px_4px_0_#141414] sm:text-sm">
          {tagline}
        </p>
      </div>
    </div>
  );
}
