import type { Locale } from "./i18n";

const MONTHS: Record<Locale, readonly string[]> = {
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const PRESENT: Record<Locale, string> = { pt: "atual", en: "present" };

/** "2026-05" vira "mai 2026" ou "May 2026". "2026" fica só o ano. */
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split("-");
  if (!month) return year;
  const index = Number(month) - 1;
  if (!Number.isInteger(index) || index < 0 || index > 11) {
    throw new Error(`Mês inválido: ${value}`);
  }
  return `${MONTHS[locale][index]} ${year}`;
}

export function formatPeriod(start: string, end: string | undefined, locale: Locale): string {
  const from = formatMonth(start, locale);
  const to = end ? formatMonth(end, locale) : PRESENT[locale];
  return from === to ? from : `${from} - ${to}`;
}
