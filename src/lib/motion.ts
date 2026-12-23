/**
 * Regras de movimento do site, as mesmas no CSS (variáveis --dur-* e --ease-*
 * no globals.css) e no JavaScript. Um teste confere que os dois lados batem.
 *
 * Personalidade de HQ: rápido e com impacto. A entrada passa um pouco do
 * ponto e volta (overshoot), a saída é seca, uma coisa importante por vez.
 */

/** Durações em milissegundos, do aperto de botão à virada de página. */
export const duration = {
  /** botão afundando, hover */
  press: 120,
  /** elemento pequeno entrando ou saindo */
  fast: 220,
  /** bloco, balão, entrada de marca */
  base: 420,
  /** estouro grande */
  slow: 620,
  /** folha virando de um lado ao outro */
  turn: 950,
} as const;

/** A mesma duração em segundos, que é como o GSAP conta. */
export const seconds = Object.fromEntries(
  Object.entries(duration).map(([name, ms]) => [name, ms / 1000]),
) as { [K in keyof typeof duration]: number };

/**
 * Curvas no formato do CSS. O GSAP usa os equivalentes em `ease` logo abaixo.
 * - out: chega no lugar e para, sem sobra
 * - in: sai de cena acelerando
 * - pow: impacto com passada pequena (assinatura do site)
 * - pop: estouro com passada grande, para marca e "POW!"
 */
export const cssEase = {
  out: "cubic-bezier(0.2, 0, 0, 1)",
  in: "cubic-bezier(0.3, 0, 1, 1)",
  pow: "cubic-bezier(0.2, 1.2, 0.4, 1)",
  pop: "cubic-bezier(0.2, 1.6, 0.4, 1)",
} as const;

/** Equivalentes das curvas acima no GSAP. */
export const ease = {
  out: "power3.out",
  in: "power2.in",
  pow: "back.out(1.4)",
  pop: "back.out(2.6)",
  /** sai e chega devagar, para o que viaja pela tela */
  travel: "power3.inOut",
  /** folha virando: levanta sem pressa e assenta macio */
  page: "sine.inOut",
} as const;

/** Intervalo entre itens de uma lista que entram em sequência. */
export const stagger = 0.05;

/** Quanto tempo a tela de entrada fica parada antes de sair. */
export const introHoldMs = 1850;
