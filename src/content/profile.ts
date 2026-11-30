import type { Localized } from "@/lib/i18n";

/**
 * Texto de apresentação. Para mudar o que aparece no topo do site, edite
 * aqui e dê push: a Vercel publica sozinha.
 */
export const profile = {
  location: { pt: "Salvador, Bahia", en: "Salvador, Brazil" } satisfies Localized,
  availability: {
    pt: "Aberto a estágio ou vaga júnior",
    en: "Open to internship or junior roles",
  } satisfies Localized,
  role: {
    pt: "Engenharia de software com IA, full stack e infraestrutura",
    en: "Software engineering with AI, full stack and infrastructure",
  } satisfies Localized,
  intro: {
    pt: "Faço estágio no Núcleo de Inteligência Artificial do TCU, onde construo software com agentes de IA. Também cuido da infraestrutura de TI da Cassi Turismo e dou aula de dados e IA no SENAI Bahia.",
    en: "I'm an intern at the Artificial Intelligence Unit of TCU, Brazil's Federal Court of Accounts, where I build software with AI agents. I also run the IT infrastructure at Cassi Turismo and teach data and AI at SENAI Bahia.",
  } satisfies Localized,
  about: {
    pt: [
      "Estudo Engenharia de Software na UCSAL e no TCU desenvolvo com agentes de IA como motor principal, usando Claude Code, MCP e engenharia de contexto. Trabalho perto do time do ChatTCU, que cerca de 80% dos servidores do tribunal usam todo dia.",
      "Na Cassi Turismo cuido de servidores Linux e Windows Server, firewall, VPN e da rede de mais de 100 pessoas. Na Fábrica de Software da UCSAL faço backend em Java com Spring Boot. Essa mistura me fez gostar de software que aguenta produção, com log, permissão e backup pensados desde o começo.",
      "Gosto de medir antes de afirmar. Escrevo sobre IA, Linux e segurança, e boa parte do que construo fica em código aberto.",
    ],
    en: [
      "I study Software Engineering at UCSAL, and at TCU I build software with AI agents as the main engine, using Claude Code, MCP and context engineering. I work close to the ChatTCU team, whose assistant is used daily by about 80% of the court's staff.",
      "At Cassi Turismo I manage Linux and Windows servers, firewall, VPN and the network for 100+ people. At UCSAL's Software Factory I work on Java and Spring Boot backends. This mix made me care about software that holds up in production, with logging, permissions and backups planned from day one.",
      "I like to measure before I claim. I write about AI, Linux and security, and a good part of what I build is open source.",
    ],
  } satisfies Localized<string[]>,
  /** Destaques rápidos do topo. */
  now: [
    {
      org: "TCU",
      role: { pt: "Estágio em Engenharia de Software", en: "Software Engineering Intern" },
      detail: { pt: "Agentes de IA, MCP e engenharia de contexto", en: "AI agents, MCP and context engineering" },
    },
    {
      org: "Cassi Turismo",
      role: { pt: "Analista de Infraestrutura de TI", en: "IT Infrastructure Analyst" },
      detail: { pt: "Linux, Windows Server, firewall e VPN", en: "Linux, Windows Server, firewall and VPN" },
    },
    {
      org: "SENAI Bahia",
      role: { pt: "Professor", en: "Instructor" },
      detail: { pt: "Dados, IA e banco de dados", en: "Data, AI and databases" },
    },
  ] satisfies { org: string; role: Localized; detail: Localized }[],
};
