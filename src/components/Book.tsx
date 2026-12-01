"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import type { Ui } from "@/content/ui";
import { bookPages, hashForPage, pageIndexFromHash } from "@/lib/book";
import { duration } from "@/lib/motion";
import { playPageTurn } from "@/lib/sound";

type Turn = { from: number; to: number; dir: "forward" | "back" };

/** As animações .turn-* do globals.css usam a mesma duração (--dur-slow). */
const TURN_MS = duration.slow;
const SOUND_KEY = "page-sound";

// Preferência de som guardada no navegador, lida sem piscar na hidratação.
const soundListeners = new Set<() => void>();
function readSound(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
}
function writeSound(on: boolean) {
  try {
    localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    // sem storage, vale só nesta visita
  }
  soundListeners.forEach((listener) => listener());
}
function subscribeSound(listener: () => void) {
  soundListeners.add(listener);
  return () => soundListeners.delete(listener);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isTyping(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
}

export function Book({ pages, labels, t }: { pages: React.ReactNode[]; labels: string[]; t: Ui["book"] }) {
  const [current, setCurrent] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [announce, setAnnounce] = useState("");
  const sound = useSyncExternalStore(subscribeSound, readSound, () => true);

  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentRef = useRef(0);
  const busy = useRef(false);
  const soundRef = useRef(sound);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  const goTo = useCallback(
    (target: number, { push = true, animate = true, withSound = true } = {}) => {
      const from = currentRef.current;
      if (busy.current || target === from || target < 0 || target >= pages.length) return;

      if (push) {
        const url = hashForPage(target) || `${window.location.pathname}${window.location.search}`;
        window.history.pushState(null, "", url);
      }
      currentRef.current = target;
      setAnnounce(`${t.page} ${target + 1} ${t.of} ${pages.length}: ${labels[target]}`);
      if (withSound && soundRef.current) playPageTurn();

      // a aba ativa aparece inteira na faixa (no celular a faixa rola de lado)
      tabRefs.current[target]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });

      const scroller = scrollRefs.current[target];
      scroller?.scrollTo({ top: 0 });

      const settle = () => {
        setTurn(null);
        setCurrent(target);
        busy.current = false;
        scroller?.focus({ preventScroll: true });
      };

      if (!animate || prefersReducedMotion()) {
        settle();
        return;
      }
      busy.current = true;
      setTurn({ from, to: target, dir: target > from ? "forward" : "back" });
      window.setTimeout(settle, TURN_MS);
    },
    [labels, pages.length, t.of, t.page],
  );

  // Abre na página do #hash e acompanha o voltar do navegador e os links.
  useEffect(() => {
    const sync = () => goTo(pageIndexFromHash(window.location.hash), { push: false });
    const start = pageIndexFromHash(window.location.hash);
    if (start !== 0) goTo(start, { push: false, animate: false, withSound: false });
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [goTo]);

  // Setas do teclado viram a página, menos quando a pessoa está digitando.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || isTyping(event.target)) return;
      if (event.key === "ArrowRight") goTo(currentRef.current + 1);
      if (event.key === "ArrowLeft") goTo(currentRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  function onPointerDown(event: React.PointerEvent) {
    if (event.pointerType === "mouse") return;
    swipe.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: React.PointerEvent) {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    // deslize horizontal claro, para não brigar com a rolagem da página
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      goTo(currentRef.current + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <div className="flex h-full flex-col">
      <nav aria-label={t.tabs} className="book-tabs relative z-20 shrink-0 border-b-[3px] border-line bg-bg">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 sm:px-5">
          <ul className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto py-2.5 sm:gap-2">
            {labels.map((label, index) => {
              const active = index === current;
              return (
                <li key={label} className="shrink-0">
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md border-[2.5px] px-3 py-1 text-xs font-bold uppercase tracking-wide transition-colors sm:text-sm ${
                      active
                        ? "border-line bg-yellow text-on-color shadow-[3px_3px_0_var(--shadow)]"
                        : "border-transparent hover:border-line hover:bg-surface"
                    }`}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => writeSound(!sound)}
            aria-pressed={sound}
            aria-label={sound ? t.soundOn : t.soundOff}
            title={sound ? t.soundOn : t.soundOff}
            className="comic-btn grid size-9 shrink-0 place-items-center bg-surface text-base"
          >
            <span aria-hidden="true">{sound ? "🔊" : "🔈"}</span>
          </button>
        </div>
      </nav>

      <div
        className="book relative min-h-0 flex-1 overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
      >
        {pages.map((node, index) => {
          const isCurrent = index === current;
          const isFrom = turn?.from === index;
          const isTo = turn?.to === index;
          const visible = turn ? isFrom || isTo : isCurrent;

          let motion = "";
          let layer = 0;
          if (turn?.dir === "forward") {
            if (isFrom) [motion, layer] = ["turn-forward", 2];
            if (isTo) [motion, layer] = ["turn-under", 1];
          } else if (turn?.dir === "back") {
            if (isTo) [motion, layer] = ["turn-back", 2];
            if (isFrom) [motion, layer] = ["turn-under", 1];
          }

          const prev = index - 1;
          const next = index + 1;

          return (
            // moldura que gira; o miolo dentro dela é que rola
            <div
              key={bookPages[index]}
              data-page={bookPages[index]}
              inert={!isCurrent}
              aria-hidden={!isCurrent}
              className={`book-page ${motion}`}
              style={{ zIndex: layer, visibility: visible ? "visible" : "hidden" }}
            >
              <div
                ref={(el) => {
                  scrollRefs.current[index] = el;
                }}
                tabIndex={-1}
                className="book-scroll"
              >
                {node}
                {/* a capa não tem "Próxima": as abas já levam a qualquer página */}
                {index === 0 ? null : (
                <div className="book-pager mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 pb-10">
                  {prev >= 0 ? (
                    <button
                      type="button"
                      onClick={() => goTo(prev)}
                      className="comic-btn bg-surface px-4 py-2 text-sm font-bold"
                    >
                      ‹ {t.prevPage}: {labels[prev]}
                    </button>
                  ) : (
                    <span />
                  )}
                  {next < pages.length ? (
                    <button
                      type="button"
                      onClick={() => goTo(next)}
                      className="comic-btn bg-yellow px-4 py-2 text-sm font-bold text-on-color"
                    >
                      {t.nextPage}: {labels[next]} ›
                    </button>
                  ) : null}
                </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
