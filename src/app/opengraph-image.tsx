import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Raster Motion — Interactive Swiss Motion Library";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#F7F6F2",
          color: "#111111",
          fontFamily: "Helvetica Neue, Arial, sans-serif",
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.06) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="48" height="48" viewBox="0 0 48 48">
              <ellipse cx="24" cy="10" rx="16" ry="3.5" fill="#111111" />
              <ellipse cx="24" cy="19" rx="19" ry="3.5" fill="#111111" />
              <ellipse cx="24" cy="29" rx="19" ry="3.5" fill="#E62E00" />
              <ellipse cx="24" cy="38" rx="14" ry="3.5" fill="#111111" />
            </svg>
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#444444",
              }}
            >
              Swiss International Style · Motion System
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              fontFamily: "monospace",
              color: "#555555",
            }}
          >
            v2.0
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: "-0.055em",
              lineHeight: 0.96,
            }}
          >
            <span>Raster Motion</span>
            <span style={{ color: "#E62E00", marginLeft: 8 }}>.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#444444",
              letterSpacing: "-0.015em",
              lineHeight: 1.35,
            }}
          >
            359 Interactive Motion Studies · 10 Deep-Dive Issues · Copy Code &amp;
            AI Prompts
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(17,17,17,0.18)",
            paddingTop: 22,
            fontSize: 19,
            color: "#555555",
          }}
        >
          <span>Live Duration · Compare Mode · Pure CSS &amp; React</span>
          <span style={{ color: "#111111", fontWeight: 600 }}>
            raster-motion
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
