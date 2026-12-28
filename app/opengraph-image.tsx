import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — WordPress & Elementor Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#EDF0EE",
          padding: 36,
          display: "flex",
          gap: 20,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 28,
            padding: 48,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              color: "#10261E",
            }}
          >
            {profile.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: "#10261E",
            }}
          >
            Websites that make your business look its best.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "#4B5F57",
            }}
          >
            WordPress · Elementor Pro · Shopify · WooCommerce · ClickFunnels
          </div>
        </div>

        <div
          style={{
            width: 320,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#1D6B4C",
              borderRadius: 28,
              padding: 36,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "#FFFFFF",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 82,
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              {String(profile.fiverr.rating)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", fontSize: 26, fontWeight: 600 }}>
                Top Rated on Fiverr
              </div>
              <div style={{ display: "flex", fontSize: 19, color: "#CFE0D6" }}>
                {`From ${profile.fiverr.reviewCount} reviews`}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              backgroundColor: "#CFE0D6",
              borderRadius: 28,
              padding: 28,
              color: "#10261E",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            coderarif.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
