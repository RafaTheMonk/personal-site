import type { Localized } from "@/lib/i18n";

export type Experience = {
  org: Localized;
  role: Localized;
  /** "AAAA-MM". Sem fim, aparece como atual. */
  start: string;
  end?: string;
  place: Localized;
  points: Localized<string[]>;
  stack?: string[];
};

export const experience: Experience[] = [
  {
    org: { pt: "Tribunal de Contas da União (TCU)", en: "Brazilian Federal Court of Accounts (TCU)" },
    role: { pt: "Estagiário de Engenharia de Software", en: "Software Engineering Intern" },
    start: "2026-05",
    place: { pt: "Brasília, remoto", en: "Brasília, remote" },
    points: {
      pt: [
        "Desenvolvo com agentes de IA como motor principal na Fábrica de Software Inteligente do Núcleo de Inteligência Artificial",
        "Orquestro agentes com Claude Code e MCP e faço engenharia de contexto para saídas estruturadas e fáceis de revisar",
        "Documento a metodologia para o resto da TI do tribunal e trabalho junto do time do ChatTCU",
      ],
      en: [
        "I build software with AI agents as the main engine at the Intelligent Software Factory of the AI Unit",
        "I orchestrate agents with Claude Code and MCP and do context engineering for structured, reviewable output",
        "I document the methodology for the rest of the court's IT and work alongside the ChatTCU team",
      ],
    },
    stack: ["Claude Code", "MCP", "Python", "Git"],
  },
  {
    org: { pt: "Cassi Turismo", en: "Cassi Turismo" },
    role: { pt: "Analista de Infraestrutura de TI", en: "IT Infrastructure Analyst" },
    start: "2026-03",
    place: { pt: "Salvador, híbrido", en: "Salvador, hybrid" },
    points: {
      pt: [
        "Cuido da infraestrutura de TI da empresa, que atende mais de 100 colaboradores, e coordeno a equipe de TI",
        "Administro servidores Linux e Windows Server, firewall, VPN, switches e proxy",
        "Implantei políticas de segurança de rede e controle de acesso",
      ],
      en: [
        "I run the company's IT infrastructure, serving 100+ employees, and coordinate the IT team",
        "I manage Linux and Windows Server machines, firewall, VPN, switches and proxy",
        "I put network security and access control policies in place",
      ],
    },
    stack: ["Linux", "Windows Server", "TCP/IP", "VPN"],
  },
  {
    org: { pt: "SENAI Bahia", en: "SENAI Bahia" },
    role: { pt: "Professor de Dados, IA e Banco de Dados", en: "Instructor, Data, AI and Databases" },
    start: "2026-06",
    place: { pt: "Salvador, presencial", en: "Salvador, on site" },
    points: {
      pt: [
        "Dou Fundamentos de Dados e IA e Banco de Dados em cursos técnicos e de qualificação",
        "Modelagem, SQL, procedures e triggers, aprendizado de máquina e visualização de dados com Python",
        "Preparo o material das aulas, com animações interativas e jogos que rodam no laboratório",
      ],
      en: [
        "I teach Data and AI Fundamentals and Databases in technical and vocational programs",
        "Modeling, SQL, procedures and triggers, machine learning and data visualization with Python",
        "I build the class materials myself, including interactive animations and games for the lab",
      ],
    },
    stack: ["Python", "SQL", "scikit-learn"],
  },
  {
    org: { pt: "REA_L Innovation", en: "REA_L Innovation" },
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    start: "2026-01",
    end: "2026-05",
    place: { pt: "Remoto", en: "Remote" },
    points: {
      pt: [
        "Plataforma de análise de documentos com Node.js, Express e React",
        "Gemini para análise semântica e pipeline de NLP que categoriza o que é extraído",
        "API REST com MongoDB, coleta por web scraping e deploy serverless com CI/CD",
      ],
      en: [
        "Document analysis platform with Node.js, Express and React",
        "Gemini for semantic analysis and an NLP pipeline that categorizes extracted content",
        "REST API with MongoDB, web scraping and serverless deployment with CI/CD",
      ],
    },
    stack: ["Node.js", "React", "MongoDB", "Gemini"],
  },
  {
    org: { pt: "Cassi Turismo", en: "Cassi Turismo" },
    role: { pt: "Suporte técnico", en: "Technical Support" },
    start: "2023-12",
    end: "2025-10",
    place: { pt: "Salvador, remoto", en: "Salvador, remote" },
    points: {
      pt: [
        "Kanban dos chamados no Trello, que reduziu o tempo de resolução em cerca de 25%",
        "Padronizei vouchers e reservas com planilhas, automações e uma base reorganizada, reduzindo inconsistências em cerca de 30%",
      ],
      en: [
        "A Kanban board for tickets in Trello, which cut resolution time by about 25%",
        "Standardized vouchers and bookings with spreadsheets, automation and a reorganized database, cutting inconsistencies by about 30%",
      ],
    },
  },
  {
    org: { pt: "Perfil Instalações e Tecnologia", en: "Perfil Instalações e Tecnologia" },
    role: { pt: "Estagiário de TI, licitações e dados", en: "IT, Procurement and Data Intern" },
    start: "2023-02",
    end: "2023-12",
    place: { pt: "Salvador", en: "Salvador" },
    points: {
      pt: ["Planilhas de controle e implantação de um banco MySQL para os processos licitatórios"],
      en: ["Tracking spreadsheets and a MySQL database for the bidding processes"],
    },
  },
];
