import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B1424",
          borderRadius: "7px",
          border: "1.5px solid #2BB3B8",
          color: "#E8F0F4",
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        VM
      </div>
    ),
    {
      ...size,
    }
  );
}
