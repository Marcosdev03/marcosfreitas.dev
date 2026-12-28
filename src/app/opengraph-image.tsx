import { ImageResponse } from "next/og";
import { monogramPath } from "@/data/brand";

export const alt = "Marcos Freitas Dev — Engenharia de Software, Backend e Cloud";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#09090b", color: "#fafafa", display: "flex", flexDirection: "column", padding: 64, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="56" height="56" viewBox="0 0 64 64"><path d={monogramPath} fill="#fafafa" /></svg>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>Marcos Freitas <span style={{ color: "#2563eb", marginLeft: 8 }}>Dev</span></div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, borderTop: "1px solid #27272a", marginTop: 28 }}>
        <div style={{ fontSize: 65, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1 }}>Engenharia de Software,</div>
        <div style={{ display: "flex", fontSize: 65, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1 }}>Backend &amp; <span style={{ color: "#2563eb" }}>Cloud.</span></div>
        <div style={{ fontSize: 24, color: "#a1a1aa", marginTop: 22 }}>Python · QA · DevOps · AWS</div>
      </div>
      <div style={{ fontSize: 20, color: "#a1a1aa", borderTop: "1px solid #27272a", paddingTop: 20 }}>marcosfreitas.dev</div>
    </div>,
    size,
  );
}
