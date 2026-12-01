/**
 * Dados fixos do site. Na Vercel a URL de produção vem de
 * VERCEL_PROJECT_PRODUCTION_URL; NEXT_PUBLIC_SITE_URL sobrescreve, por
 * exemplo com um domínio próprio.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Rafael Brito",
  url: resolveSiteUrl(),
  /** Aparece no contato e no currículo. É o mesmo das candidaturas. */
  email: "rafaelbritovaladares@gmail.com",
  links: {
    github: "https://github.com/RafaTheMonk",
    linkedin: "https://www.linkedin.com/in/rafael-brito-ba3021b4",
  },
  /** Foto do perfil do GitHub. Trocar a foto lá troca aqui também. */
  avatar: "https://avatars.githubusercontent.com/u/115993082?v=4&s=480",
} as const;
