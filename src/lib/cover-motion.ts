import { gsap, SplitText } from "@/lib/gsap";
import { ease, seconds, stagger } from "@/lib/motion";

/** O que a entrada mexe e devolve ao CSS quando termina. */
const CLEAR = "transform,opacity,visibility";

type Target = Element | Element[] | null | undefined;

/** Tem algo para animar? (o GSAP reclama no console de alvo vazio) */
function present(target: Target): target is Element | Element[] {
  return Array.isArray(target) ? target.length > 0 : Boolean(target);
}

/**
 * Capa montada quadro a quadro, como página de HQ sendo desenhada: o quadro
 * chega, o letreiro da faixa entra, o nome é carimbado letra por letra, o balão abre a
 * partir do rabinho, o "IA!" estoura com um tremido e os botões e cartões
 * entram em sequência. Uns 1,3 s no total.
 *
 * Só roda escondida atrás da tela de entrada, que é quem chama: assim o
 * estado inicial (tudo fora do lugar) nunca aparece de surpresa. A foto não
 * some (só gira e cresce) para não atrasar a pintura principal da página.
 */
export function coverEntrance(cover: Element): gsap.core.Timeline {
  const one = (name: string) => cover.querySelector(`[data-cover="${name}"]`);
  const children = (name: string) => Array.from(one(name)?.children ?? []);

  const title = one("title");
  const actions = children("actions") as HTMLElement[];
  const burst = cover.querySelector(".cover-burst");

  // os botões têm transição de CSS no transform, que brigaria com o GSAP
  actions.forEach((el) => (el.style.transition = "none"));

  const split = title ? SplitText.create(title, { type: "words,chars", aria: "auto" }) : null;

  const tl = gsap.timeline({
    defaults: { duration: seconds.fast, ease: ease.out, clearProps: CLEAR },
    onComplete: () => {
      actions.forEach((el) => (el.style.transition = ""));
      // devolve o título inteiro: leitor de tela e quebra de linha voltam ao normal
      split?.revert();
    },
  });

  const from = (target: Target, vars: gsap.TweenVars, at: number) => {
    if (present(target)) tl.from(target, vars, at);
  };

  from(one("panel"), { scale: 0.96, y: 16, duration: seconds.base, ease: ease.pow }, 0);
  // a faixa vermelha fica; o texto dela entra pelos lados (mover a faixa mostrava o fundo creme)
  const [brand, handle] = children("strip");
  from(brand, { x: -40, autoAlpha: 0 }, 0.05);
  from(handle, { x: 40, autoAlpha: 0 }, 0.1);
  from(cover.querySelector(".cover-lines"), { scale: 0.3, autoAlpha: 0, duration: seconds.slow }, 0.05);
  from(one("photo"), { scale: 0.5, rotation: -14, duration: seconds.base, ease: ease.pop }, 0.12);
  from(one("badge"), { x: -24, autoAlpha: 0 }, 0.15);
  from(
    split?.chars,
    {
      autoAlpha: 0,
      scale: 2.2,
      yPercent: -30,
      rotation: () => gsap.utils.random(-16, 16),
      ease: ease.pop,
      stagger: 0.035,
    },
    0.18,
  );
  from(one("role"), { y: 12, autoAlpha: 0 }, 0.5);
  from(
    one("balloon"),
    { scale: 0.4, autoAlpha: 0, transformOrigin: "2.5rem 100%", duration: seconds.base, ease: ease.pop },
    0.55,
  );
  if (burst) {
    tl.from(burst, { scale: 0, rotation: -70, duration: seconds.base, ease: "back.out(3)" }, 0.62).to(
      burst,
      { keyframes: { x: [0, -6, 6, -4, 4, 0] }, duration: 0.3, ease: "none" },
      ">-0.1",
    );
  }
  from(actions, { y: 18, autoAlpha: 0, stagger, ease: ease.pow }, 0.75);
  from(children("now"), { y: 22, autoAlpha: 0, stagger: stagger * 1.2, ease: ease.pow }, 0.85);

  return tl;
}
