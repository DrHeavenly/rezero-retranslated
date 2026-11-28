import { ImageResponse } from "next/og";
import { getArcBySlug, getArcs } from "@/lib/chapters";
import { arcGround } from "@/lib/palette";
import { arcProgress } from "@/lib/libraryStatus";
import { OG_SIZE, OgGenko, OgWordmark, ogFonts, rgba } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "The arc's title, with its Japanese title on manuscript paper";
export const dynamicParams = false;

export function generateStaticParams() {
  return getArcs().map((arc) => ({ arc: arc.arcSlug }));
}

/** Used by the arc page and, through inheritance, by each of its chapters. */
export default async function Image({ params }: { params: Promise<{ arc: string }> }) {
  const { arc: arcParam } = await params;
  const arc = getArcBySlug(arcParam);
  if (!arc) return new Response("Not found", { status: 404 });

  const { ground, on } = arcGround(arc.arc);
  const name = arc.name ?? arc.shortTitle;
  const progress = arc.chapterCount ? arcProgress(arc) : "Not translated yet";
  const nameJa = arc.nameJa ?? "";
  const length = Array.from(nameJa).length;
  const twoColumns = length > 5;
  const rows = twoColumns ? Math.ceil(length / 2) : length;
  const cell = Math.min(120, Math.floor(470 / Math.max(rows, 1)));
  const fonts = await ogFonts(`Re:Zero Re:Translated Arc ${arc.arc} ${name} ${progress}`, `訳${nameJa}`);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: ground, padding: "64px 80px", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", maxWidth: 720 }}>
          <OgWordmark color={rgba(on, 0.75)} seal={on} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Literata", fontSize: 34, color: rgba(on, 0.75) }}>{`Arc ${arc.arc}`}</div>
            <div style={{ display: "flex", marginTop: 12, fontFamily: "Literata", fontWeight: 600, fontSize: name.length > 18 ? 84 : 104, lineHeight: 1, letterSpacing: "-0.03em", color: on }}>{name}</div>
          </div>
          <div style={{ display: "flex", fontFamily: "Literata", fontSize: 28, color: rgba(on, 0.75) }}>{progress}</div>
        </div>
        {nameJa && <OgGenko text={nameJa} rows={rows} cell={cell} ink={on} line={rgba(on, 0.38)} />}
      </div>
    ),
    { ...size, fonts },
  );
}
