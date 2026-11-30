import { ImageResponse } from "next/og";

import { profile } from "@/content/profile";

import type { Locale } from "./i18n";

export const ogSize = { width: 1200, height: 630 };

/** Imagem de prévia (LinkedIn, WhatsApp, Discord), gerada no build. */
export function ogImage(locale: Locale) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0d0f13",
          color: "#e7e9ed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#98a1ae" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#8fc79c" }} />
          {profile.availability[locale]} · {profile.location[locale]}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>Rafael Brito</div>
          <div style={{ fontSize: 38, color: "#8cc8d8", lineHeight: 1.25 }}>{profile.role[locale]}</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#98a1ae" }}>
          <span>TCU</span>
          <span>Cassi Turismo</span>
          <span>SENAI Bahia</span>
          <span>NASA Space Apps</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
