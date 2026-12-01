import type { Localized } from "@/lib/i18n";

/** Como eu uso IA no trabalho. Texto em primeira pessoa, revisado pelo Rafael. */
export const aiPractice = {
  title: { pt: "Como eu uso IA", en: "How I use AI" } satisfies Localized,
  points: {
    pt: [
      "Trato o que a IA responde como hipótese. Antes de aceitar código, rodo e passo pelos testes.",
      "Peço evidência com arquivo e linha, e aceito \"não encontrei\" como resposta.",
      "Separo premissa de julgamento. Primeiro confiro o que o modelo assumiu, depois avalio a conclusão.",
      "Confiro fora do modelo. Numa revisão de um sistema de vendas que mantenho, a IA tratou dois códigos diferentes como iguais e os testes passaram porque partiam da mesma suposição. Foram os pagamentos reais que mostraram o erro, e desfiz sem afetar ninguém.",
      "Quando dá, meço. No tutor de matemática, um harness compara custo e acerto de cada modelo antes de eu trocar.",
    ],
    en: [
      "I treat what AI answers as a hypothesis. Before accepting code, I run it and put it through the tests.",
      "I ask for evidence with file and line, and I accept \"not found\" as an answer.",
      "I separate premise from judgment. First I check what the model assumed, then I evaluate the conclusion.",
      "I check outside the model. In a review of a sales system I maintain, the AI treated two different codes as the same and the tests passed because they shared that assumption. Real payment data showed the mistake, and I rolled it back before it affected anyone.",
      "When I can, I measure. In the math tutor, a harness compares each model's cost and accuracy before I switch.",
    ],
  } satisfies Localized<string[]>,
  article: {
    label: { pt: "Artigo sobre premissa falsa em IA", en: "Article on false premises in AI (Portuguese)" } satisfies Localized,
    href: "https://www.linkedin.com/pulse/o-racioc%C3%ADnio-brilhante-sobre-premissa-errada-como-modelos-brito-jv8of/",
  },
};
