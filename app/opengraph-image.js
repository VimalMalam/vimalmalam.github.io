import { ImageResponse } from "next/og";
import { siteConfig, getSiteUrl } from "@/content/site";

export const alt = `${siteConfig.name} — Full Stack Developer in Ahmedabad`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const LAYERS = [
  { index: "01", name: "Interface", tech: "React" },
  { index: "02", name: "API", tech: "Node.js, Express" },
  { index: "03", name: "Data", tech: "MySQL" },
  { index: "04", name: "Notifications", tech: "Firebase" },
];

export default function OpenGraphImage() {
  const siteHost = getSiteUrl().replace(/^https?:\/\//, "");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#0B1424",
          backgroundImage:
            "radial-gradient(circle at 80% 45%, rgba(43, 179, 184, 0.16), transparent 45%), radial-gradient(circle at 18% 85%, rgba(255, 180, 84, 0.08), transparent 40%)",
          padding: "72px 76px",
          color: "#E8F0F4",
          fontFamily: "sans-serif",
          border: "1px solid rgba(43, 179, 184, 0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "620px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 20,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#2BB3B8",
              marginBottom: "20px",
            }}
          >
            {siteConfig.location}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              color: "#E8F0F4",
            }}
          >
            {siteConfig.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 600,
              color: "#2BB3B8",
              marginTop: "22px",
            }}
          >
            {siteConfig.roleTitle}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 23,
              lineHeight: 1.45,
              color: "#A3B7C6",
              marginTop: "22px",
              maxWidth: "560px",
            }}
          >
            React, Node.js, Express, MySQL &amp; Firebase — interfaces, REST
            APIs, authentication and notifications.
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "40px",
              gap: "12px",
              alignItems: "center",
              fontSize: 18,
              color: "#FFB454",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#FFB454",
              }}
            />
            <span>{siteHost}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "390px",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 15,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#A3B7C6",
              marginBottom: "4px",
            }}
          >
            THE STACK
          </div>
          {LAYERS.map((layer, idx) => (
            <div
              key={layer.index}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#15243A",
                border:
                  idx === 0
                    ? "1.5px solid #2BB3B8"
                    : "1px solid rgba(232, 240, 244, 0.16)",
                borderRadius: "14px",
                padding: "18px 22px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FFB454",
                  }}
                >
                  {layer.index}
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#E8F0F4",
                  }}
                >
                  {layer.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 15,
                  color: "#2BB3B8",
                }}
              >
                {layer.tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
