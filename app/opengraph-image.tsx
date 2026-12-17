import { ImageResponse } from "next/og";

export const alt = "Iqra, PharmD — Pharmacist & Healthcare Marketing Consultant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social-share preview card (WhatsApp, LinkedIn, Facebook, X, etc.)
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
          background: "linear-gradient(135deg, #EAF2EC 0%, #FBFAF6 60%, #F1CC93 140%)",
          color: "#122A25",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="92" height="92" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#1F4B43" />
            <rect x="12.5" y="7" width="4" height="18" fill="#FBFAF6" />
            <rect x="9.5" y="7" width="10" height="2.2" rx="0.4" fill="#FBFAF6" />
            <rect x="9.5" y="22.8" width="10" height="2.2" rx="0.4" fill="#FBFAF6" />
            <circle cx="23" cy="23.4" r="2.3" fill="#D98C3D" />
          </svg>
          <div style={{ fontSize: 60, letterSpacing: "0.2em", display: "flex", color: "#122A25" }}>
            IQRA<span style={{ color: "#D98C3D", marginLeft: -8 }}>.</span>
          </div>
          <div style={{ width: 2, height: 60, background: "#122A25", opacity: 0.25 }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 18,
              letterSpacing: "0.24em",
              color: "#3C4B44",
              fontFamily: "sans-serif",
              lineHeight: 1.6,
            }}
          >
            <span>PHARMACIST</span>
            <span>&amp; MARKETING</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 950 }}>
            Your trusted pharmacist &amp; marketing partner
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#3C4B44", fontFamily: "sans-serif" }}>
            Licensed PharmD · Patient-centred care · Healthcare marketing
          </div>
        </div>
      </div>
    ),
    size
  );
}
