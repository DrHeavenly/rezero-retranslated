import { ImageResponse } from "next/og";
import { getArcs } from "@/lib/chapters";
import { OG_SIZE, OgCover, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Re:Zero Re:Translated: the arcs as a shelf of volumes with Japanese titles";

export default async function Image() {
  const arcs = getArcs().slice(-4);
  const fonts = await ogFonts("Re:Zero Starting Life in Another World", arcs.map((arc) => arc.nameJa ?? "").join(""));
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#f8f8fb", padding: "52px 72px 60px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontFamily: "Literata", fontWeight: 600, fontSize: 96, lineHeight: 1, letterSpacing: "-0.035em", color: "#211e2e" }}>Re:Zero</div>
          <div style={{ display: "flex", fontFamily: "Literata", fontSize: 36, color: "#666276" }}>Starting Life in Another World</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {arcs.map((arc) => <OgCover key={arc.arc} volume={arc.arc} nameJa={arc.nameJa ?? ""} width={246} />)}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
