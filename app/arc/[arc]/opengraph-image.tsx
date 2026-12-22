import { ImageResponse } from "next/og";
import { getArcBySlug, getArcs } from "@/lib/chapters";
import { arcProgress } from "@/lib/libraryStatus";
import { OG_SIZE, OgCover, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "The arc's title, with its Japanese title on its cover";
export const dynamicParams = false;

export function generateStaticParams() {
  return getArcs().map((arc) => ({ arc: arc.arcSlug }));
}

/** Used by the arc page and, through inheritance, by each of its chapters. */
export default async function Image({ params }: { params: Promise<{ arc: string }> }) {
  const { arc: arcParam } = await params;
  const arc = getArcBySlug(arcParam);
  if (!arc) return new Response("Not found", { status: 404 });

  const name = arc.name ?? arc.shortTitle;
  const progress = arc.chapterCount ? arcProgress(arc) : "Not translated yet";
  const nameJa = arc.nameJa ?? "";
  const fonts = await ogFonts(`Re:Zero Re:Translated Arc ${arc.arc} ${name} ${progress}`, nameJa);

  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", background: "#f8f8fb", padding: "60px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 660, fontFamily: "Literata", color: "#666276" }}>
          <div style={{ display: "flex", fontSize: 28 }}>Re:Zero Re:Translated</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34 }}>{`Arc ${arc.arc}`}</div>
            <div style={{ display: "flex", marginTop: 12, fontWeight: 600, fontSize: name.length > 18 ? 80 : 96, lineHeight: 1.04, letterSpacing: "-0.03em", color: "#211e2e" }}>{name}</div>
          </div>
          <div style={{ display: "flex", fontSize: 28 }}>{progress}</div>
        </div>
        <OgCover arc={arc.arc} nameJa={nameJa} width={330} />
      </div>
    ),
    { ...size, fonts },
  );
}
