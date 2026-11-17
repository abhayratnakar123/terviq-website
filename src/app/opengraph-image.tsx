import { ImageResponse } from "next/og";

export const alt = "Terviq Technologies: Engineering products. Delivering progress.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background:
            "radial-gradient(circle at 20% 0%, rgba(79,124,255,0.35), transparent 55%), radial-gradient(circle at 100% 100%, rgba(56,198,224,0.18), transparent 50%), #0b0d14",
          color: "#f4f5f8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #4f7cff, #38c6e0)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            T
          </div>
          <div style={{ fontSize: 34, fontWeight: 600 }}>Terviq Technologies</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            <span>Engineering products.</span>
            <span>Delivering progress.</span>
          </div>
          <div style={{ fontSize: 30, color: "#a3a9bb" }}>
            SaaS · Backend · AI · Full-Stack Development
          </div>
        </div>
      </div>
    ),
    size,
  );
}
