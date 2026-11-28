import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = site.ogImage.alt;
export const size = site.ogImage.size;
export const contentType = "image/png";

// Link-preview image, generated once at build time.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#2553a5",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 36 }}>{site.name}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>Production software at a fixed price, delivered in weeks.</div>
      </div>
    ),
    size,
  );
}
