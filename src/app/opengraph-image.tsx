import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Fahad Rehmani — Fractional Engineering Leader & Principal Architect";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          padding: "64px 80px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle Radial Glow & Wireframe Lines */}
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)",
          }}
        />

        {/* Top Header Monogram */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              backgroundColor: "#ffffff",
              color: "#000000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            FR
          </div>
          <span
            style={{
              color: "#a1a1aa",
              fontSize: 18,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontFamily: "monospace",
            }}
          >
            Fahad Rehmani &bull; Fractional Tech Lead
          </span>
        </div>

        {/* Main Headline & Excerpt */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 940 }}>
          <h1
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Fractional engineering leader for product teams
          </h1>
          <p
            style={{
              fontSize: 22,
              color: "#a1a1aa",
              lineHeight: 1.45,
              margin: 0,
              maxWidth: 820,
            }}
          >
            I partner with funded startups to unblock velocity, scale Next.js architectures, and eliminate technical debt.
          </p>
        </div>

        {/* Footer Meta & Telemetry */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.15)",
            paddingTop: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              fontSize: 16,
              color: "#d4d4d8",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            <span>Next.js 15 &bull; React 19</span>
            <span style={{ color: "#52525b" }}>|</span>
            <span>High Concurrency</span>
            <span style={{ color: "#52525b" }}>|</span>
            <span>4+ Years Exp</span>
          </div>

          <span
            style={{
              fontSize: 18,
              color: "#ffffff",
              fontWeight: 600,
              fontFamily: "monospace",
              letterSpacing: "0.05em",
            }}
          >
            https://fahadrehmani.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
