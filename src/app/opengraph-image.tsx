import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default share card for every page that doesn't set its own (products use their photo).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #06231a 0%, #0f4433 60%, #145a43 100%)",
          color: "white",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 72, height: 72, background: "#c9a24a", transform: "rotate(45deg)", borderRadius: 10 }} />
          <div style={{ fontSize: 34, letterSpacing: 8, color: "#dcbb6c", textTransform: "uppercase" }}>Empire Stores</div>
        </div>
        <div style={{ fontSize: 120, marginTop: 40, lineHeight: 1 }}>{site.name}</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#dcefe6" }}>Fashion · Kitchenware · Appliances · Essentials</div>
        <div style={{ fontSize: 32, marginTop: 48, color: "#dcbb6c", fontStyle: "italic" }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
