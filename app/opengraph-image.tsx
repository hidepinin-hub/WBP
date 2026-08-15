import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#0D1B2A",
          padding: "96px",
        }}
      >
        <div style={{ display: "flex", width: 96, height: 1, backgroundColor: "#B79A5B", marginBottom: 40 }} />
        <div style={{ display: "flex", fontSize: 30, color: "#B79A5B", letterSpacing: 4 }}>
          WHITE BRIDGE PARTNERS
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 56,
            color: "#FFFFFF",
            marginTop: 24,
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          {siteConfig.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#F5F5F3", marginTop: 40, opacity: 0.7 }}>
          {siteConfig.nameJa}
        </div>
      </div>
    ),
    { ...size },
  );
}
