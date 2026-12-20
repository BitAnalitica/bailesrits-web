import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Escuela de Baile Rits — Salsa, bachata y ritmos latinos en Jesús María";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/salsa-dip-estudio.webp"));
  const src = `data:image/webp;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FFF9F2",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "64px",
            width: "720px",
          }}
        >
          <div style={{ display: "flex", color: "#8A5A10", fontSize: 24, letterSpacing: 4, fontWeight: 700 }}>
            ACADEMIA DE BAILE · JESÚS MARÍA
          </div>
          <div style={{ display: "flex", marginTop: 24, color: "#1F1417", fontSize: 76, fontWeight: 800, lineHeight: 1.02 }}>
            Escuela de Baile Rits
          </div>
          <div style={{ display: "flex", marginTop: 28, color: "#7A1C32", fontSize: 36, fontWeight: 600 }}>
            Salsa, bachata y ritmos latinos
          </div>
          <div style={{ display: "flex", marginTop: 40, width: 120, height: 8, background: "#D4932A", borderRadius: 8 }} />
        </div>
        <div style={{ display: "flex", width: "480px", height: "630px", background: "#1F1417" }}>
          <img src={src} alt="" width={480} height={630} style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    size,
  );
}
