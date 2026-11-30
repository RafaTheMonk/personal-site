"use client";

import { useEffect, useState } from "react";

import { BritosLogo } from "./BritosLogo";
import { SpeedLines } from "./Comic";

/**
 * Tela de entrada com a marca. Quem decide se ela aparece é o script do
 * <head> (layout.tsx): só na home, uma vez por sessão e nunca para quem
 * pediu movimento reduzido. A animação é toda em CSS; aqui só tem o "pular".
 */
export function Intro({ tagline }: { tagline: string }) {
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "play") return;
    const skip = () => setSkipped(true);
    window.addEventListener("keydown", skip, { once: true });
    return () => window.removeEventListener("keydown", skip);
  }, []);

  return (
    <div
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
