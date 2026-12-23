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

/** "2026-12-03" vira "3 dez 2026" ou "3 Dec 2026". */
export function formatDay(value: string, locale: Locale): string {
  return `${Number(value.slice(8))} ${formatMonth(value.slice(0, 7), locale)}`;
}

const SINCE: Record<Locale, string> = { pt: "desde", en: "since" };

/** "desde mai 2026" ou "since May 2026". */
export function formatSince(start: string, locale: Locale): string {
  return `${SINCE[locale]} ${formatMonth(start, locale)}`;
}

export function formatPeriod(start: string, end: string | undefined, locale: Locale): string {
  const from = formatMonth(start, locale);
  const to = end ? formatMonth(end, locale) : PRESENT[locale];
  return from === to ? from : `${from} - ${to}`;
}
