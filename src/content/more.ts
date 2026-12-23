import type { Localized } from "@/lib/i18n";

export const awards: { title: Localized; by: string; date: string; note: Localized }[] = [
  {
    title: {
      pt: "Finalista do NASA International Space Apps Challenge",
      en: "Finalist, NASA International Space Apps Challenge",
    },
    by: "NASA Space Apps, Salvador",
    date: "2026-11",
    note: { pt: "Régua de Fogo, equipe Timeout Zero", en: "Régua de Fogo, team Timeout Zero" },
  },
  {
    title: {
      pt: "Entre os vencedores do Hackathon+ do TJBA",
      en: "Among the winners, TJBA Hackathon+",
    },
    by: "Tribunal de Justiça da Bahia",
    date: "2025-10",
    note: { pt: "Justina AI, entre os três melhores", en: "Justina AI, top three" },
  },
  {
    title: {
      pt: "Vencedor do Hackathon Sprint UCSAL (HSU2K25)",
      en: "Winner, UCSAL Hackathon Sprint (HSU2K25)",
    },
    by: "Universidade Católica do Salvador",
    date: "2025-10",
    note: { pt: "MASA, IA contra a insegurança alimentar infantil", en: "MASA, AI against child food insecurity" },
  },
];

/**
 * Artigos, todos em português. O texto fica em articles/<slug>.md e abre em
 * /articles/<slug>. `url` é a publicação original, no LinkedIn.
 */
export type Article = {
  slug: string;
  title: string;
  /** Uma frase, para a busca do Google e para quem recebe o link. */
  description: string;
  /** Dia da publicação no LinkedIn: "2026-12-03". */
  date: string;
  url: string;
  topic: Localized;
};

export const writing: Article[] = [
  {
    slug: "janela-de-contexto-e-autocompact",
    title: "Janela de contexto e autocompact: o que muda quando o Claude Code passa a compactar em 400k tokens",
    description:
      "O que é a janela de contexto, por que encher ela até o fim piora a resposta e quando vale trocar os 400k pelo 1M.",
    date: "2026-12-03",
    url: "https://www.linkedin.com/pulse/janela-de-contexto-e-autocompact-o-que-muda-quando-claude-brito-nwwyf/",
    topic: { pt: "Agentes de IA", en: "AI agents" },
  },
  {
    slug: "raciocinio-brilhante-premissa-errada",
    title: "O raciocínio brilhante sobre a premissa errada: como modelos de IA chegam a conclusões falsas",
    description:
      "Por que modelos de linguagem raciocinam bem a partir de um ponto de partida errado, o que a pesquisa mostra e como reduzir o risco.",
    date: "2026-11-28",
    url: "https://www.linkedin.com/pulse/o-racioc%C3%ADnio-brilhante-sobre-premissa-errada-como-modelos-brito-jv8of/",
    topic: { pt: "IA", en: "AI" },
  },
  {
    slug: "tutor-de-matematica-com-ia",
    title: "Tutor de matemática com IA: como economizar?",
    description:
      "Montei um tutor de álgebra linear e medi se um modelo mais barato corrige os meus erros tão bem quanto o mais caro.",
    date: "2026-11-05",
    url: "https://www.linkedin.com/pulse/tutor-de-matem%C3%A1tica-com-ia-como-economizar-rafael-brito-bltjf/",
    topic: { pt: "IA", en: "AI" },
  },
  {
    slug: "ruidos-no-sonarqube",
    title: "O problema dos ruídos no SonarQube",
    description:
      "Auditei 100 achados do SonarQube um por um. Quatro valeram, e o resto quase escondeu o melhor deles.",
    date: "2026-09-06",
    url: "https://www.linkedin.com/pulse/o-problema-dos-ru%C3%ADdos-sonarqube-rafael-brito-ler3f/",
    topic: { pt: "Qualidade de código", en: "Code quality" },
  },
  {
    slug: "senha-sudo-pam-faillock",
    title: "O bug da senha sudo que não é bug: entenda o pam_faillock",
    description:
      "Por que o sudo diz que a senha está errada mesmo estando certa, e como destravar sem reiniciar.",
    date: "2026-07-08",
    url: "https://www.linkedin.com/pulse/o-bug-da-senha-sudo-que-n%C3%A3o-%C3%A9-entenda-pamfaillock-rafael-brito-oebvf/",
    topic: { pt: "Linux", en: "Linux" },
  },
  {
    slug: "claude-md-inchado",
    title: "Como um CLAUDE.md inchado degrada a performance do agente, e o padrão simples que resolve",
    description:
      "Meu arquivo de contexto chegou a 53 KB. O que isso custa em toda sessão e como cortei pela metade sem perder informação.",
    date: "2026-06-03",
    url: "https://www.linkedin.com/pulse/como-um-claudemd-inchado-degrada-performance-do-agente-rafael-brito-lz89f/",
    topic: { pt: "Agentes de IA", en: "AI agents" },
  },
  {
    slug: "vps-com-docker",
    title: "Do zero ao servidor na nuvem: como configurei minha VPS com Docker",
    description:
      "Como tirei um bot da minha máquina e coloquei numa VPS com Docker e cronjob, com os erros do caminho.",
    date: "2026-03-21",
    url: "https://www.linkedin.com/pulse/do-zero-ao-servidor-na-nuvem-como-configurei-minha-vps-rafael-brito-hm0hf/",
    topic: { pt: "Infraestrutura", en: "Infrastructure" },
  },
];

export const education: { school: string; course: Localized; start: string; end: string }[] = [
  {
    school: "Universidade Católica do Salvador (UCSAL)",
    course: { pt: "Bacharelado em Engenharia de Software", en: "B.S. in Software Engineering" },
    start: "2024-08",
    end: "2029-07",
  },
  {
    school: "SENAI Dendezeiros",
    course: { pt: "Técnico em Desenvolvimento de Sistemas", en: "Technical degree in Systems Development" },
    start: "2022-08",
    end: "2024-03",
  },
];

/** Certificados com o link onde qualquer pessoa confere. */
export const certificates: { name: string; href: string }[] = [
  { name: "Fortinet NSE 1", href: "https://www.credly.com/badges/ea0fcb1d-e5b3-4553-822d-4093becabce5/public_url" },
  { name: "Cisco Ethical Hacker", href: "https://www.credly.com/badges/30b07cfa-d914-44d7-a6dc-d0152088c4bc/public_url" },
  { name: "Cisco Introduction to Cybersecurity", href: "https://www.credly.com/badges/5e67f4a8-8a4b-44de-bdd3-92512ecbf920/public_url" },
  { name: "HackerRank SQL (Advanced)", href: "https://www.hackerrank.com/certificates/7886be8fad35" },
];

export const communities: { name: string; role: Localized }[] = [
  {
    name: "Liga Empreendedora da UFBA",
    role: { pt: "Diretoria de TI, criei o LENS", en: "IT board, built LENS" },
  },
  {
    name: "Embaixadores Estudantis do Google 2026",
    role: { pt: "Embaixador", en: "Ambassador" },
  },
  {
    name: "Fábrica de Software da UCSAL",
    role: { pt: "Backend Java com Spring Boot", en: "Java and Spring Boot backend" },
  },
];

export const languages: Localized<string[]> = {
  pt: ["Português nativo", "Inglês B2"],
  en: ["Native Portuguese", "English B2"],
};
