import { ImageResponse } from "next/og";

export const alt = "Adagard: electronics and software product development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#f6f4ee", color: "#0b0b0b" }}>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4 }}>Adagard</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#17707a" }}>Electronics &amp; software product development</div>
      </div>
    ),
    size,
  );
}
