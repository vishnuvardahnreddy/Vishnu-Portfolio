import { ImageResponse } from "next/og";
import { project } from "@/lib/surfaces";

export const alt = "Vishnu Vardhan Reddy, aeronautical engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const wing = project(0).rings.map(({ points }) => `M${points.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join("L")}Z`);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          color: "#14171a",
          padding: "68px 72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 60 }}>Vishnu Vardhan Reddy</div>
        <div style={{ display: "flex", marginTop: 10, fontSize: 32, color: "#5c656c" }}>
          Aeronautical engineering: CFD, FEA, thermal and CAD
        </div>
        <svg width="1056" height="350" viewBox="-2.1 -0.7 4.2 1.4" style={{ marginTop: 20 }}>
          {wing.map((path, index) => (
            <path key={index} d={path} fill="#ffffff" stroke="#14171a" strokeWidth="0.005" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
