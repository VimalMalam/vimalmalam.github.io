import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B1424",
          borderRadius: "36px",
          border: "4px solid #2BB3B8",
          color: "#E8F0F4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 74,
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          VM
        </div>
        <div
          style={{
            display: "flex",
            width: "84px",
            height: "6px",
            borderRadius: "9999px",
            backgroundColor: "#FFB454",
            marginTop: "14px",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
