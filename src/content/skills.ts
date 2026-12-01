import type { Localized } from "@/lib/i18n";

/**
 * Competências com prova: cada área aponta onde a competência aparece de
 * verdade. Link que começa com "/" é página do site (ganha /en em inglês),
 * "#" é uma página do livro da home, e o resto é link externo verificável.
 */
export type Evidence = { label: Localized; href: string };

export type SkillArea = {
  id: string;
  title: Localized;
  skills: Localized<string[]>;
  evidence: Evidence[];
};

const CREDLY = "https://www.credly.com/badges";

export const skillAreas: SkillArea[] = [
  {
    id: "ai",
    title: { pt: "IA aplicada", en: "Applied AI" },
    skills: {
      pt: ["Claude Code", "agentes e MCP", "engenharia de contexto", "Gemini e outros LLMs", "avaliação de modelos"],
      en: ["Claude Code", "agents and MCP", "context engineering", "Gemini and other LLMs", "model evaluation"],
    },
    evidence: [
      { label: { pt: "Estágio no Núcleo de IA do TCU", en: "Internship at TCU's AI Unit" }, href: "#experience" },
      { label: { pt: "Harness que compara custo e acerto de modelos", en: "Harness comparing model cost and accuracy" }, href: "/projects/tutor-de-matematica" },
      { label: { pt: "Verificador de alucinação em peças jurídicas", en: "Hallucination checker for legal briefs" }, href: "/projects/verificador-juridico-ia" },
      { label: { pt: "Justina AI, entre os vencedores do TJBA", en: "Justina AI, among the TJBA winners" }, href: "/projects/justina-ai" },
    ],
  },
  {
    id: "backend",
    title: { pt: "Back-end e full stack", en: "Back end and full stack" },
    skills: {
      pt: ["TypeScript", "Next.js", "Node.js", "Java e Spring Boot", "PostgreSQL e Prisma", "testes com Vitest"],
      en: ["TypeScript", "Next.js", "Node.js", "Java and Spring Boot", "PostgreSQL and Prisma", "testing with Vitest"],
    },
    evidence: [
      { label: { pt: "LENS, em produção desde outubro de 2026", en: "LENS, in production since October 2026" }, href: "/projects/lens" },
      { label: { pt: "Plataforma na REA_L Innovation", en: "Platform at REA_L Innovation" }, href: "#experience" },
      { label: { pt: "Este site, com testes e CI", en: "This site, with tests and CI" }, href: "https://github.com/RafaTheMonk/personal-site" },
      { label: { pt: "Certificado SQL (Advanced) da HackerRank", en: "HackerRank SQL (Advanced) certificate" }, href: "https://www.hackerrank.com/certificates/7886be8fad35" },
    ],
  },
  {
    id: "infra",
    title: { pt: "Infraestrutura e segurança", en: "Infrastructure and security" },
    skills: {
      pt: ["Linux", "Windows Server", "redes TCP/IP", "firewall e VPN", "controle de acesso", "Row Level Security"],
      en: ["Linux", "Windows Server", "TCP/IP networking", "firewall and VPN", "access control", "Row Level Security"],
    },
    evidence: [
      { label: { pt: "Infraestrutura da Cassi Turismo, mais de 100 pessoas", en: "Cassi Turismo's infrastructure, 100+ people" }, href: "#experience" },
      { label: { pt: "Segurança do LENS com RLS, 2FA e auditoria", en: "LENS security with RLS, 2FA and audit trail" }, href: "/projects/lens" },
      { label: { pt: "Fortinet NSE 1 no Credly", en: "Fortinet NSE 1 on Credly" }, href: `${CREDLY}/ea0fcb1d-e5b3-4553-822d-4093becabce5/public_url` },
      { label: { pt: "Cisco Ethical Hacker no Credly", en: "Cisco Ethical Hacker on Credly" }, href: `${CREDLY}/30b07cfa-d914-44d7-a6dc-d0152088c4bc/public_url` },
    ],
  },
];
