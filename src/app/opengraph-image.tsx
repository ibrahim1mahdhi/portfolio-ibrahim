import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";

export const alt = `${personal.name} — Software Engineer & Odoo Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#070b14",
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e8edf6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#22d3ee", fontFamily: "monospace" }}>
          ❯ whoami
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{personal.name}</div>
          <div style={{ fontSize: 36, color: "#3b82f6", marginTop: 16 }}>
            Software Engineer · Odoo Developer · Backend
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a0abbf" }}>
          Python · PostgreSQL · Odoo 19 · Node.js · DevOps — {personal.location}
        </div>
      </div>
    ),
    size,
  );
}
