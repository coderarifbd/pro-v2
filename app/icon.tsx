import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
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
          backgroundColor: "#1D6B4C",
          borderRadius: 16,
          color: "#FFFFFF",
          fontSize: 44,
          fontWeight: 600,
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
