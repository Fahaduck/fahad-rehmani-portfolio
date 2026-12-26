import { ImageResponse } from "next/og";
export const alt = "Fahad Rehmani, founder of NexFlow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#FAF7F2", color: "#111110", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, backgroundColor: "#111110", color: "#FAF7F2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 900 }}>N</div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 900 }}><span>Nex</span><span style={{ color: "#E85D04" }}>Flow</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 900, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>Quotes sent. No reply.</span><span style={{ color: "#E85D04" }}>Job gone.</span>
        </div>
        <div style={{ fontSize: 30, color: "#55534E" }}>Fahad Rehmani, founder. Free audit, paid pilot, complete system.</div>
      </div>
    ),
    size
  );
}
