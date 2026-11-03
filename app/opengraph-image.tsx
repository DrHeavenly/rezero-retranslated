import { ImageResponse } from "next/og";

export const alt = "Re:Zero Re:Translated — the web novel in English";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", width: "100%", height: "100%", background: "#e9ece5", color: "#1e2333", padding: "72px", position: "relative", flexDirection: "column", justifyContent: "center" }}>
    <div style={{ display: "flex", fontSize: 28, color: "#a93a2f", marginBottom: 32 }}>Re:Translated</div>
    <div style={{ display: "flex", fontFamily: "serif", fontSize: 112, lineHeight: 1, fontWeight: 700 }}>Re:Zero</div>
    <div style={{ display: "flex", fontSize: 34, marginTop: 20 }}>Starting Life in Another World</div>
    <div style={{ display: "flex", fontSize: 24, color: "#4f5566", marginTop: 48 }}>The web novel in English</div>
    <div style={{ display: "flex", position: "absolute", right: 66, top: 68, flexDirection: "column", border: "2px solid #a93a2f", padding: 12 }}>{Array.from({ length: 5 }, (_, index) => <div key={index} style={{ display: "flex", width: 72, height: 72, border: "1px solid #c7a49b" }} />)}</div>
  </div>, size);
}
