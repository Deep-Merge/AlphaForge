import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(145deg, #0C1526 0%, #0A1220 50%, #08101C 100%)",
          padding: 64,
          fontFamily: "system-ui",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 280,
            background:
              "radial-gradient(ellipse at 30% 0%, rgba(62,207,190,0.2), transparent 60%)",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            color: "#F2F6FC",
            letterSpacing: "-0.02em",
          }}
        >
          AlphaForge
          <span style={{ color: "#3ECFBE", marginLeft: 12 }}>AI</span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            color: "#9AABC4",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          AI analyzes, explains, and assists — FSM-gated trading intelligence.
        </div>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 16,
            fontSize: 18,
            color: "#3ECFBE",
            fontFamily: "ui-monospace",
          }}
        >
          <span>Decision Engine</span>
          <span style={{ color: "#6B7D99" }}>·</span>
          <span>Risk Intel</span>
          <span style={{ color: "#6B7D99" }}>·</span>
          <span>Audit Trail</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
