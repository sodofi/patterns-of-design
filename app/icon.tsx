import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F7F2EA",
          color: "#B5532A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia, serif",
          fontWeight: 300,
          fontSize: 26,
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        P
      </div>
    ),
    { ...size },
  );
}
