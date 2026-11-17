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
          padding: 72,
          background: "#F3F1EC",
          color: "#0E0E0D",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="64" height="64" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="8" fill="#0E0E0D" />
              <path d="M7.5 8h17v4.6h-6.2V24.5h-4.6V12.6H7.5z" fill="#F3F1EC" />
              <rect x="20.2" y="19.9" width="4.3" height="4.6" rx="0.8" fill="#FF4F1A" />
            </svg>
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1.5 }}>Terviq</div>
          </div>
          <div style={{ fontSize: 20, color: "#5F5B54", letterSpacing: 2 }}>SOFTWARE DEVELOPMENT AGENCY</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 700, lineHeight: 0.98, letterSpacing: -5 }}>
          <span>Engineering products.</span>
          <span style={{ display: "flex" }}>
            Delivering progress<span style={{ color: "#FF4F1A" }}>.</span>
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #0E0E0D", paddingTop: 22, fontSize: 24, color: "#5F5B54" }}>
          <span>SaaS · AI · Backend · Full-Stack · Payments</span>
          <span>US · UK · EU · CA · AU · NZ</span>
        </div>
      </div>
    ),
    size,
  );
}
