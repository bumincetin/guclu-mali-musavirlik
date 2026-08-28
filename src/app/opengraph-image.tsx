import { ImageResponse } from "next/og";
import { siteConfig, FOUNDED_YEAR } from "@/content/site";

export const alt = `${siteConfig.name} – SMMM Selma Çetin, Ankara`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Text-only social card (fonts are system fallbacks – no external fetch). */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#f8f5ef",
          color: "#171f1b",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#2a6b58", letterSpacing: 4 }}>
          <div style={{ width: 40, height: 2, background: "#a8873a" }} />
          ANKARA · {FOUNDED_YEAR}&apos;TEN BERİ
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, maxWidth: 1000 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 34, color: "#3a433e", fontFamily: "system-ui, sans-serif" }}>
            SMMM Selma Çetin · Muhasebe, vergi, SGK ve şirket işlemleri
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#5f6862", fontFamily: "system-ui, sans-serif" }}>
          <span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
          <span>{siteConfig.contact.phoneDisplay}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
