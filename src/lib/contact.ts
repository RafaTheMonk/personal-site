/**
 * Validação única do formulário de contato, usada no navegador e na API.
 * Devolve códigos de erro e cada idioma traduz na tela.
 */

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  /** Honeypot: campo invisível que só robô preenche. */
  website?: string;
};

export type ContactField = "name" | "email" | "message";
export type ContactErrors = Partial<Record<ContactField, true>>;

export type ContactParseResult =
  | { success: true; data: ContactInput }
  | { success: false; errors: ContactErrors };

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 200 },
  message: { min: 1, max: 2000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseContact(input: unknown): ContactParseResult {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const data: ContactInput = {
    name: field(raw.name),
    email: field(raw.email),
    message: field(raw.message),
    website: field(raw.website),
  };

  const errors: ContactErrors = {};
  if (data.name.length < CONTACT_LIMITS.name.min || data.name.length > CONTACT_LIMITS.name.max) {
    errors.name = true;
  }
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > CONTACT_LIMITS.email.max) {
    errors.email = true;
  }
  if (data.message.length < CONTACT_LIMITS.message.min || data.message.length > CONTACT_LIMITS.message.max) {
    errors.message = true;
  }

  return Object.keys(errors).length > 0 ? { success: false, errors } : { success: true, data };
}
