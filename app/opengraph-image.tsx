import { ImageResponse } from "next/og";

export const alt = "ByteOps: AWS, DevOps & DevSecOps Consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "linear-gradient(135deg, #020617 0%, #0f172a 60%, #0c4a6e 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
          Byte<span style={{ color: "#22d3ee" }}>Ops</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>
            Cut your AWS bill. Ship faster. Secure by default.
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#94a3b8" }}>
            AWS-certified DevOps &amp; DevSecOps consulting
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#22d3ee" }}>
          www.bytesops.com
        </div>
      </div>
    ),
    { ...size }
  );
}
