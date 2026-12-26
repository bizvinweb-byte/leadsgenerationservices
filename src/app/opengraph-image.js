import { ImageResponse } from "next/og";

export const alt = "Lead Generation Services in Noida | Brandmingo Media Private Limited";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #0b0f19 0%, #1c1917 55%, #fb8002 140%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#fb8002",
              color: "#ffffff",
              padding: "10px 24px",
              borderRadius: "999px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            BRANDMINGO &bull; NOIDA
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#fbbf24",
            }}
          >
            5.0 / 5 (36 Google Reviews)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            Lead Generation Services in Noida
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#e2e8f0",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            OTP-Verified B2B, SaaS &amp; Real Estate Leads &bull; Meta &amp; Google Ads Funnels &bull; 3.8x Avg ROAS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: 24,
            fontSize: 22,
            color: "#cbd5e1",
          }}
        >
          <div>ITHUM TOWER, B-806, Sector 62, Noida</div>
          <div style={{ color: "#fb8002", fontWeight: 700 }}>leadsgenerationservices.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
