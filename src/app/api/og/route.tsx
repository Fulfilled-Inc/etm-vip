import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "ETM VIP";
  const subtitle = searchParams.get("subtitle") ?? "Premium Tour Service";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#030712",
          backgroundImage:
            "radial-gradient(circle at 25px 25px, #1f2937 2%, transparent 0%), radial-gradient(circle at 75px 75px, #1f2937 2%, transparent 0%)",
          backgroundSize: "100px 100px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 80px",
            maxWidth: "900px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 800,
              color: "white",
              marginBottom: 20,
            }}
          >
            ETM{" "}
            <span style={{ color: "#fbbf24", marginLeft: 10 }}>VIP</span>
          </div>

          {/* Title */}
          <div
            style={{
              display: "flex",
              fontSize: 52,
              fontWeight: 700,
              color: "white",
              textAlign: "center",
              lineHeight: 1.2,
              maxWidth: "800px",
            }}
          >
            {title}
          </div>

          {/* Subtitle */}
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#9ca3af",
              marginTop: 20,
              textAlign: "center",
            }}
          >
            {subtitle}
          </div>

          {/* Accent line */}
          <div
            style={{
              display: "flex",
              width: 120,
              height: 4,
              backgroundColor: "#fbbf24",
              marginTop: 30,
              borderRadius: 2,
            }}
          />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
