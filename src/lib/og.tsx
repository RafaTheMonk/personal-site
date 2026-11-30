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
          background: "#ffd23f",
          border: "14px solid #141414",
          fontFamily: "sans-serif",
          color: "#141414",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#e5402b",
            color: "#fffaf0",
            padding: "16px 48px",
            borderBottom: "8px solid #141414",
            fontSize: 30,
            fontWeight: 800,
            textTransform: "uppercase",
          }}
        >
          <span>{locale === "pt" ? "Portfólio em quadrinhos" : "A portfolio in comics"}</span>
          <span>{locale === "pt" ? "Edição nº 1" : "Issue #1"}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 64px", gap: 20 }}>
          <div style={{ fontSize: 120, fontWeight: 900, letterSpacing: -2, textTransform: "uppercase", lineHeight: 1 }}>
            Rafael Brito
          </div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#fffaf0",
              border: "6px solid #141414",
              borderRadius: 40,
              padding: "16px 32px",
              fontSize: 36,
              fontWeight: 700,
              boxShadow: "10px 10px 0 #141414",
            }}
          >
            {profile.role[locale]}
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, padding: "0 64px 40px", fontSize: 26, fontWeight: 800 }}>
          {["TCU", "Cassi Turismo", "SENAI Bahia", "NASA Space Apps"].map((item) => (
            <span key={item} style={{ background: "#fffaf0", border: "4px solid #141414", padding: "6px 16px" }}>
              {item}
            </span>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
