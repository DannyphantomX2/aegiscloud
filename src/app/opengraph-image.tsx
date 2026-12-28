import { ImageResponse } from "next/og";

export const alt = "AegisCloud: intelligent cloud security";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#070b14", color: "#f4f7fc" }}>
        <div style={{ fontSize: 36, color: "#31d6c0" }}>AegisCloud</div>
        <div style={{ fontSize: 76, marginTop: 24 }}>Your Cloud. Secured by Intelligence.</div>
      </div>
    ),
    size,
  );
}
