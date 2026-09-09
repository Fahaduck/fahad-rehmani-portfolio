import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 15,
          background: "#000000",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontFamily: "monospace, sans-serif",
          fontWeight: 800,
          letterSpacing: "-0.5px",
          border: "1px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        FR
      </div>
    ),
    {
      ...size,
    }
  );
}
