import { ImageResponse } from "next/og";
import { OG_SIZE, OgGenko, OgWordmark, ogFonts, rgba } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Re:Zero Re:Translated: Re:ゼロから始める異世界生活 on manuscript paper";

const TITLE_JA = "Re:ゼロから始める異世界生活";
const SHU = "#e8836f";

export default async function Image() {
  const fonts = await ogFonts("Re:Zero Re:TranslatedStarting Life in Another World An English translation of the web novel", `訳${TITLE_JA}`);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#141826", padding: "64px 80px", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <OgWordmark color="#a6acbb" seal={SHU} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Literata", fontWeight: 600, fontSize: 132, lineHeight: 0.92, letterSpacing: "-0.035em", color: "#e8eaf0" }}>Re:Zero</div>
            <div style={{ display: "flex", marginTop: 24, fontFamily: "Literata", fontSize: 40, color: "#a6acbb" }}>Starting Life in Another World</div>
          </div>
          <div style={{ display: "flex", fontFamily: "Literata", fontSize: 26, color: "#959bab" }}>An English translation of the web novel</div>
        </div>
        <OgGenko text={TITLE_JA} rows={7} cell={68} ink="#e8eaf0" line={rgba(SHU, 0.4)} />
      </div>
    ),
    { ...size, fonts },
  );
}
