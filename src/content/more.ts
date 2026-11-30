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

/** Artigos no LinkedIn. Todos em português. */
export const writing: { title: string; url: string; topic: Localized }[] = [
  {
    title: "O raciocínio brilhante sobre a premissa errada: como modelos de IA chegam a conclusões falsas",
    url: "https://www.linkedin.com/pulse/o-racioc%C3%ADnio-brilhante-sobre-premissa-errada-como-modelos-brito-jv8of/",
    topic: { pt: "IA", en: "AI" },
  },
  {
    title: "Como um CLAUDE.md inchado degrada a performance do agente, e o padrão simples que resolve",
    url: "https://www.linkedin.com/pulse/como-um-claudemd-inchado-degrada-performance-do-agente-rafael-brito-lz89f/",
    topic: { pt: "Agentes de IA", en: "AI agents" },
  },
  {
    title: "Tutor de matemática com IA: como economizar?",
    url: "https://www.linkedin.com/pulse/tutor-de-matem%C3%A1tica-com-ia-como-economizar-rafael-brito-bltjf/",
    topic: { pt: "IA", en: "AI" },
  },
  {
    title: "O problema dos ruídos no SonarQube",
    url: "https://www.linkedin.com/pulse/o-problema-dos-ru%C3%ADdos-sonarqube-rafael-brito-ler3f/",
    topic: { pt: "Qualidade de código", en: "Code quality" },
  },
  {
    title: "O bug da senha sudo que não é bug: entenda o pam_faillock",
    url: "https://www.linkedin.com/pulse/o-bug-da-senha-sudo-que-n%C3%A3o-%C3%A9-entenda-pamfaillock-rafael-brito-oebvf/",
    topic: { pt: "Linux", en: "Linux" },
  },
  {
    title: "Do zero ao servidor na nuvem: como configurei minha VPS com Docker",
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

export const certificates: string[] = [
  "Fortinet NSE 1",
  "Cisco Ethical Hacker",
  "Cisco Introduction to Cybersecurity",
  "HackerRank SQL (Advanced)",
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
