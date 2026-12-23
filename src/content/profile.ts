import type { Localized } from "@/lib/i18n";

/**
 * Texto de apresentação. Para mudar o que aparece no topo do site, edite
 * aqui e dê push: a Vercel publica sozinha.
 */
export const profile = {
  availability: {
    pt: "Aberto a vagas em desenvolvimento, IA e infraestrutura",
    en: "Open to roles in software development, AI and infrastructure",
  } satisfies Localized,
  /** Cidade, no cabeçalho do currículo. */
  location: { pt: "Salvador, BA", en: "Salvador, Brazil" } satisfies Localized,
  role: {
    pt: "Engenharia de software com IA, full stack e infraestrutura",
    en: "Software engineering with AI, full stack and infrastructure",
  } satisfies Localized,
  /** Título da página inicial na busca do Google e na aba. Até uns 60 caracteres. */
  headline: {
    pt: "Rafael Brito | Engenharia de Software e IA em Salvador",
    en: "Rafael Brito | Software Engineering and AI in Brazil",
  } satisfies Localized,
  intro: {
    pt: "Faço estágio no Núcleo de Inteligência Artificial do TCU, onde construo software com agentes de IA. Também cuido da infraestrutura de TI da Cassi Turismo e dou aula de back-end, banco de dados e IA no SENAI Bahia.",
    en: "I'm an intern at the Artificial Intelligence Unit of TCU, Brazil's Federal Court of Accounts, where I build software with AI agents. I also run the IT infrastructure at Cassi Turismo and teach back-end development, databases and AI at SENAI Bahia.",
  } satisfies Localized,
  about: {
    pt: [
      "Estudo Engenharia de Software na UCSAL e no TCU desenvolvo com agentes de IA como motor principal, usando Claude Code, MCP e engenharia de contexto. Trabalho perto do time do ChatTCU, que cerca de 80% dos servidores do tribunal usam todo dia.",
      "Na Cassi Turismo cuido de servidores Linux e Windows Server, firewall, VPN e da rede de mais de 100 pessoas. Na Fábrica de Software da UCSAL faço backend em Java com Spring Boot, e escrevo no LinkedIn sobre IA, Linux e segurança.",
    ],
    en: [
      "I study Software Engineering at UCSAL, and at TCU I build software with AI agents as the main engine, using Claude Code, MCP and context engineering. I work close to the ChatTCU team, whose assistant is used daily by about 80% of the court's staff.",
      "At Cassi Turismo I manage Linux and Windows servers, firewall, VPN and the network for 100+ people. At UCSAL's Software Factory I work on Java and Spring Boot backends, and I write on LinkedIn about AI, Linux and security.",
    ],
  } satisfies Localized<string[]>,
  /** Destaques rápidos do topo. */
  now: [
    {
      org: "TCU",
      start: "2026-05",
      role: { pt: "Estágio em Engenharia de Software", en: "Software Engineering Intern" },
      detail: { pt: "Agentes de IA, MCP e engenharia de contexto", en: "AI agents, MCP and context engineering" },
    },
    {
      org: "Cassi Turismo",
      start: "2026-03",
      role: { pt: "Analista de Infraestrutura de TI", en: "IT Infrastructure Analyst" },
      detail: { pt: "Linux, Windows Server, firewall e VPN", en: "Linux, Windows Server, firewall and VPN" },
    },
    {
      org: "SENAI Bahia",
      start: "2026-06",
      role: { pt: "Professor", en: "Instructor" },
      detail: { pt: "Back-end com Node.js, banco de dados e IA", en: "Back-end with Node.js, databases and AI" },
    },
  ] satisfies { org: string; start: string; role: Localized; detail: Localized }[],
};
