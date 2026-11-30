"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import type { Ui } from "@/content/ui";
import { bookPages, hashForPage, pageIndexFromHash } from "@/lib/book";
import { playPageTurn } from "@/lib/sound";

type Turn = { from: number; to: number; dir: "forward" | "back" };

/** Tem que bater com a duração das animações .turn-* no globals.css. */
const TURN_MS = 760;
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

  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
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

      const page = pageRefs.current[target];
      page?.scrollTo({ top: 0 });

      const settle = () => {
        setTurn(null);
        setCurrent(target);
        busy.current = false;
        page?.focus({ preventScroll: true });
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

  // Abre na página do #hash e acompanha o voltar do navegador e os links do menu.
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

          return (
            <div
              key={bookPages[index]}
              ref={(el) => {
                pageRefs.current[index] = el;
              }}
              data-page={bookPages[index]}
              tabIndex={-1}
              inert={!isCurrent}
              aria-hidden={!isCurrent}
              className={`book-page ${motion}`}
              style={{ zIndex: layer, visibility: visible ? "visible" : "hidden" }}
            >
              {node}
            </div>
          );
        })}
      </div>

      <nav
        aria-label={t.hint}
        className="book-nav relative z-10 flex h-14 shrink-0 items-center gap-2 border-t-[3px] border-line bg-bg px-3 sm:gap-4 sm:px-5"
      >
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          aria-label={t.prev}
          className="comic-btn flex h-9 items-center gap-1 bg-surface px-3 text-sm font-bold disabled:pointer-events-none disabled:opacity-40"
        >
          <span aria-hidden="true">‹</span>
          <span className="hidden sm:inline">{t.prev}</span>
        </button>

        <ol className="mx-auto flex items-center gap-1.5 sm:gap-2">
          {labels.map((label, index) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={label}
                aria-current={index === current ? "page" : undefined}
                title={label}
                className={`block h-3 rounded-full border-2 border-line transition-all ${
                  index === current ? "w-7 bg-red" : "w-3 bg-surface hover:bg-yellow"
                }`}
              />
            </li>
          ))}
        </ol>

        <span className="hidden font-mono text-xs font-bold md:inline">
          {labels[current]} · {current + 1}/{pages.length}
        </span>

        <button
          type="button"
          onClick={() => writeSound(!sound)}
          aria-pressed={sound}
          aria-label={sound ? t.soundOn : t.soundOff}
          title={sound ? t.soundOn : t.soundOff}
          className="comic-btn grid size-9 place-items-center bg-surface text-base"
        >
          <span aria-hidden="true">{sound ? "🔊" : "🔈"}</span>
        </button>

        <button
          type="button"
          onClick={() => goTo(current + 1)}
          disabled={current === pages.length - 1}
          aria-label={t.next}
          className="comic-btn flex h-9 items-center gap-1 bg-yellow px-3 text-sm font-bold text-on-color disabled:pointer-events-none disabled:opacity-40"
        >
          <span className="hidden sm:inline">{t.next}</span>
          <span aria-hidden="true">›</span>
        </button>
      </nav>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
