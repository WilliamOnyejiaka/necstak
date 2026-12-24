import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card used by WhatsApp, LinkedIn, X, Slack, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f7f5", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 700, color: "#0b0b0c" }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#2b3dff" }} />
          Necstak
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, color: "#0b0b0c" }}>We engineer software</div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, color: "#0b0b0c" }}>
            that&nbsp;<span style={{ color: "#2b3dff" }}>scales</span>&nbsp;with you.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#6b6b72" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {["Mobile apps", "Websites", "APIs", "Databases"].map((t) => (
              <div key={t} style={{ display: "flex", border: "2px solid rgba(11,11,12,0.12)", borderRadius: 999, padding: "10px 22px", background: "#fff", color: "#0b0b0c" }}>{t}</div>
            ))}
          </div>
          <div style={{ display: "flex" }}>Built in Nigeria</div>
        </div>
      </div>
    ),
    size,
  );
}
