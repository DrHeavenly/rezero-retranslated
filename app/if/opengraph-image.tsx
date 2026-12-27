import { ImageResponse } from "next/og";
import { getIfRoutes } from "@/lib/ifStories";
import { OG_SIZE, OgCover, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Re:Zero IF routes: volumes with Japanese titles";

export default async function Image() {
  const routes = getIfRoutes();
  const fonts = await ogFonts("Re:Zero Re:Translated IF routes", routes.map((r) => r.nameJa).join(""));
  return new ImageResponse(
    (
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", height: "100%", background: "#f8f8fb", padding: "60px 72px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Literata", color: "#666276" }}>
          <div style={{ display: "flex", fontSize: 28 }}>Re:Zero Re:Translated</div>
          <div style={{ display: "flex", fontWeight: 600, fontSize: 88, lineHeight: 1, letterSpacing: "-0.035em", color: "#211e2e" }}>IF routes</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", width: 640, columnGap: 20, rowGap: 24 }}>
          {routes.map((r) => <OgCover key={r.route} volume={r.route} nameJa={r.nameJa} width={145} />)}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
