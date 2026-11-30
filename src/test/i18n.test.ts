import { describe, expect, it } from "vitest";

import { formatPeriod } from "@/lib/dates";
import { localeFromPath, switchLocalePath } from "@/lib/i18n";

describe("troca de idioma", () => {
  it.each([
    ["/", "/en"],
    ["/en", "/"],
    ["/projects", "/en/projects"],
    ["/en/projects/lens", "/projects/lens"],
  ])("%s vira %s", (from, to) => {
    expect(switchLocalePath(from)).toBe(to);
  });

  it("não confunde rota que só começa com en", () => {
    expect(localeFromPath("/entrevistas")).toBe("pt");
    expect(localeFromPath("/en/projects")).toBe("en");
  });

  it("período sem fim aparece como atual", () => {
    expect(formatPeriod("2026-05", undefined, "pt")).toBe("mai 2026 - atual");
    expect(formatPeriod("2026-01", "2026-05", "en")).toBe("Jan 2026 - May 2026");
  });
});
