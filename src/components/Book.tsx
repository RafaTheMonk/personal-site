"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import type { Ui } from "@/content/ui";
import { bookPages, hashForPage, pageIndexFromHash } from "@/lib/book";
import { arc, fold, type Point, reach, toClipPath } from "@/lib/fold";
import { gsap } from "@/lib/gsap";
import { ease, seconds } from "@/lib/motion";
import { playPageTurn } from "@/lib/sound";

type Turn = { from: number; to: number; dir: "forward" | "back" };

/** Quanto a folha anda para cada pixel do dedo: metade da tela já vira a página. */
const DRAG_GAIN = 1.8;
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
  const soundRef = useRef(sound);

  const bookRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const curlRef = useRef<HTMLDivElement | null>(null);
  const underRef = useRef<HTMLDivElement | null>(null);
  const castRef = useRef<HTMLDivElement | null>(null);
  const edgeRef = useRef<HTMLDivElement | null>(null);
  /** Folha em movimento. `corner` é onde está o canto que a pessoa puxou. */
  const active = useRef<(Turn & { corner: Point; sheet: number; dragging: boolean }) | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const grab = useRef<{ x: number; y: number; started: boolean; mouse: boolean } | null>(null);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  /** Desenha a folha com o canto no ponto dado. Mexe direto no estilo, sem passar pelo React. */
  const draw = useCallback((corner: Point) => {
    const book = bookRef.current;
    const turning = active.current;
    if (!book || !turning) return;
    const { clientWidth: w, clientHeight: h } = book;
    turning.corner = corner;
    const sheet = pageRefs.current[turning.sheet];
    const f = fold(corner, w, h);
    const layers = [flapRef.current, underRef.current, castRef.current];
    if (!f) {
      layers.forEach((el) => el && (el.style.visibility = "hidden"));
      if (sheet) sheet.style.clipPath = "";
      return;
    }
    const kept = toClipPath(f.kept);
    layers.forEach((el) => el && (el.style.visibility = "visible"));
    if (sheet) sheet.style.clipPath = kept;
    if (castRef.current) castRef.current.style.clipPath = kept;
    if (flapRef.current) flapRef.current.style.clipPath = toClipPath(f.flap);

    const place = (el: HTMLElement | null, at: Point, angle: number, width: number, opacity = 1) => {
      if (!el) return;
      // largura por escala: a faixa já pintada só estica, sem pintar de novo a cada quadro
      el.style.transform = `translate(${at.x}px, ${at.y}px) rotate(${angle}deg) scaleX(${width / 100}) translateY(-50%)`;
      el.style.opacity = String(opacity);
    };
    // a sombra some quando a folha está quase assentada, dos dois lados
    const lift = Math.min(1, f.pull / 160) * Math.min(1, (2 * w - f.pull) / 160 + 0.15);
    place(curlRef.current, f.middle, f.angle + 180, Math.min(f.pull / 2, 260));
    place(underRef.current, f.middle, f.angle, Math.min(f.pull * 0.4, 190), lift);
    place(edgeRef.current, f.edge, f.edgeAngle, 46, lift);
  }, []);

  /** Assenta a folha: ou a página nova fica, ou tudo volta como estava. */
  const settle = useCallback((done: boolean) => {
    tween.current?.kill();
    tween.current = null;
    const turning = active.current;
    active.current = null;
    // Primeiro o React esconde a página que saiu, depois o recorte some. Na
    // ordem contrária ela aparece inteira por um quadro, e a tela pisca.
    flushSync(() => {
      setTurn(null);
      if (turning && done) setCurrent(turning.to);
    });
    [flapRef.current, underRef.current, castRef.current].forEach((el) => el && (el.style.visibility = "hidden"));
    pageRefs.current.forEach((el) => el && (el.style.clipPath = ""));
    if (turning && done) {
      scrollRefs.current[turning.to]?.focus({ preventScroll: true });
    }
  }, []);

  /** Troca de página para valer: endereço, aviso para leitor de tela, som e aba. */
  const commit = useCallback(
    (target: number, { push = true, withSound = true } = {}) => {
      if (push) {
        const url = hashForPage(target) || `${window.location.pathname}${window.location.search}`;
        window.history.pushState(null, "", url);
      }
      currentRef.current = target;
      setAnnounce(`${t.page} ${target + 1} ${t.of} ${pages.length}: ${labels[target]}`);
      if (withSound && soundRef.current) playPageTurn();

      // a aba ativa aparece inteira na faixa (no celular a faixa rola de lado)
      tabRefs.current[target]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    },
    [labels, pages.length, t.of, t.page],
  );

  /** Põe a folha em cena. Para trás, é a página de destino que volta por cima. */
  const lift = useCallback((to: number, dragging: boolean) => {
    const from = currentRef.current;
    const book = bookRef.current;
    if (!book) return;
    const dir = to > from ? "forward" : "back";
    const x = dir === "forward" ? book.clientWidth : -book.clientWidth;
    scrollRefs.current[to]?.scrollTo({ top: 0 });
    active.current = { from, to, dir, dragging, sheet: dir === "forward" ? from : to, corner: { x, y: book.clientHeight } };
    // na hora: a página de baixo precisa estar visível antes do primeiro quadro da dobra
    flushSync(() => setTurn({ from, to, dir }));
  }, []);

  /** Leva o canto de onde está até um dos lados e assenta. */
  const release = useCallback(
    (done: boolean) => {
      const turning = active.current;
      const book = bookRef.current;
      if (!turning || !book) return;
      turning.dragging = false;
      const { clientWidth: w, clientHeight: h } = book;
      const toLeft = (turning.dir === "forward") === done;
      const corner = { ...turning.corner };
      const target = toLeft ? -w : w;
      const share = Math.abs(target - corner.x) / (2 * w);
      tween.current?.kill();
      tween.current = gsap.to(corner, {
        x: target,
        y: h,
        duration: Math.max(seconds.base * 0.6, seconds.turn * share),
        ease: ease.out,
        onUpdate: () => draw(corner),
        onComplete: () => settle(done),
      });
    },
    [draw, settle],
  );

  const goTo = useCallback(
    (target: number, { push = true, animate = true, withSound = true } = {}) => {
      if (target === currentRef.current || target < 0 || target >= pages.length) return;
      // clique no meio de uma virada: a que estava andando termina na hora
      if (active.current) settle(currentRef.current === active.current.to);

      const still = !animate || prefersReducedMotion();
      if (still) {
        commit(target, { push, withSound });
        scrollRefs.current[target]?.scrollTo({ top: 0 });
        setCurrent(target);
        scrollRefs.current[target]?.focus({ preventScroll: true });
        return;
      }
      lift(target, false);
      commit(target, { push, withSound });
      const book = bookRef.current;
      const forward = active.current?.dir === "forward";
      const state = { p: forward ? 0 : 1 };
      const step = () => book && draw(arc(state.p, book.clientWidth, book.clientHeight));
      step();
      tween.current = gsap.to(state, {
        p: forward ? 1 : 0,
        duration: seconds.turn,
        ease: ease.page,
        onUpdate: step,
        onComplete: () => settle(true),
      });
    },
    [commit, draw, lift, pages.length, settle],
  );

  useEffect(() => () => void tween.current?.kill(), []);

  // Abre na página do #hash antes da primeira pintura, para a capa não piscar.
  // Até aqui quem escolhe a página é o data-open do <head> (layout.tsx).
  useLayoutEffect(() => {
    const start = pageIndexFromHash(window.location.hash);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o hash só existe no navegador
    if (start !== 0) goTo(start, { push: false, animate: false, withSound: false });
    delete document.documentElement.dataset.open;
  }, [goTo]);

  // Acompanha o voltar do navegador e os links.
  useEffect(() => {
    const sync = () => goTo(pageIndexFromHash(window.location.hash), { push: false });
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
    const mouse = event.pointerType === "mouse";
    const target = event.target as HTMLElement;
    // com o mouse, só pelo canto da folha: no resto a pessoa seleciona texto
    if (mouse && (event.button !== 0 || !target.closest("[data-corner]"))) return;
    if (!mouse && (isTyping(target) || target.closest(".no-scrollbar, video"))) return;
    if (tween.current || prefersReducedMotion()) return;
    grab.current = { x: event.clientX, y: event.clientY, started: false, mouse };
  }

  function onPointerMove(event: React.PointerEvent) {
    const start = grab.current;
    const book = bookRef.current;
    if (!start || !book) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const { clientWidth: w, clientHeight: h } = book;

    if (!start.started) {
      // só depois de um movimento de lado claro, para não brigar com a rolagem
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const to = currentRef.current + (dx < 0 ? 1 : -1);
      if (to < 0 || to >= pages.length || (start.mouse && dx > 0)) {
        grab.current = null;
        return;
      }
      start.started = true;
      book.setPointerCapture(event.pointerId);
      lift(to, true);
    }
    const turning = active.current;
    if (!turning?.dragging) return;
    const base = turning.dir === "forward" ? w : -w;
    const gain = start.mouse ? 1 : DRAG_GAIN;
    const x = Math.max(-w, Math.min(w, base + dx * gain));
    // o canto sobe um pouco no meio do caminho, como folha levantada pela ponta
    const rise = Math.sin((Math.PI * (w - x)) / (2 * w)) * Math.min(w * 0.2, h * 0.25);
    draw(reach({ x, y: h - rise + Math.min(0, dy) * 0.6 }, w, h));
  }

  function onPointerEnd(event: React.PointerEvent) {
    const start = grab.current;
    grab.current = null;
    const turning = active.current;
    if (!start) return;
    if (!start.started) {
      // clique no canto também vira a página
      if (start.mouse && event.type === "pointerup") goTo(currentRef.current + 1);
      return;
    }
    if (!turning?.dragging) return;
    const w = bookRef.current?.clientWidth ?? 1;
    const dx = Math.abs(event.clientX - start.x);
    const done = event.type === "pointerup" && dx > Math.min(90, w * 0.2);
    if (done) commit(turning.to);
    release(done);
  }

  return (
    <div className="flex h-full flex-col">
      <nav aria-label={t.tabs} className="book-tabs relative z-20 shrink-0 paper bg-bg shadow-[0_1px_0_var(--hair),0_8px_16px_-10px_var(--shadow)]">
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
                    className={`rounded-[3px] px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors sm:text-sm ${
                      active
                        ? "paper bg-yellow text-on-color shadow-(--sheet)"
                        : "hover:bg-surface"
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
        ref={bookRef}
        className="book relative min-h-0 flex-1 overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {pages.map((node, index) => {
          const isCurrent = index === current;
          const isFrom = turn?.from === index;
          const isTo = turn?.to === index;
          const visible = turn ? isFrom || isTo : isCurrent;

          // a folha que dobra fica por cima da que está sendo descoberta
          const isSheet = turn?.dir === "forward" ? isFrom : isTo;
          const layer = turn && isSheet ? 3 : 1;

          const prev = index - 1;
          const next = index + 1;

          return (
            // moldura que é recortada na dobra; o miolo dentro dela é que rola
            <div
              ref={(el) => {
                pageRefs.current[index] = el;
              }}
              key={bookPages[index]}
              data-page={bookPages[index]}
              inert={!isCurrent}
              aria-hidden={!isCurrent}
              className="book-page"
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

        {/* sombra da dobra na página de baixo, sombra da borda na própria folha, e o verso */}
        <div ref={underRef} aria-hidden="true" className="fold-strip fold-under" />
        <div ref={castRef} aria-hidden="true" className="fold-layer z-[4]">
          <div ref={edgeRef} className="fold-strip fold-edge" />
        </div>
        <div ref={flapRef} aria-hidden="true" className="fold-layer fold-back z-[5]">
          <div ref={curlRef} className="fold-strip fold-curl" />
        </div>
        {current < pages.length - 1 && !turn ? (
          // sem o preventDefault o navegador começaria a selecionar texto
          <div data-corner aria-hidden="true" className="page-corner" onMouseDown={(event) => event.preventDefault()} />
        ) : null}
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
