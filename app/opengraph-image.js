import { ImageResponse } from "next/og";

export const alt = "Maya Joshi — MERN Stack & Next.js Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "linear-gradient(135deg, #0f0b07 0%, #1e140a 60%, #2a1c08 100%)",
          color: "#f0e6d6",
          fontFamily: "Georgia, serif",
          border: "8px solid #c8873a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "22px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#e09948",
            fontFamily: "sans-serif",
            fontWeight: 600,
          }}
        >
          <div style={{ width: "44px", height: "2px", background: "#e09948" }} />
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", gap: "20px", fontSize: "84px", fontWeight: 700, lineHeight: 1.05 }}>
            <span>Maya</span>
            <span style={{ color: "#e09948" }}>Joshi</span>
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#c8b49a",
              fontFamily: "sans-serif",
              fontWeight: 400,
            }}
          >
            MERN Stack &amp; Next.js Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "20px",
            color: "#e09948",
            fontFamily: "sans-serif",
          }}
        >
          {["React.js", "Next.js", "Node.js", "MongoDB", "SQL"].map((tech) => (
            <div
              key={tech}
              style={{
                padding: "8px 18px",
                borderRadius: "6px",
                border: "1px solid rgba(224,153,72,0.45)",
                background: "rgba(42,28,8,0.8)",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
