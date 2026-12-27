import { ImageResponse } from "next/og";
import { getIfRoutes, getIfStories, getIfStory } from "@/lib/ifStories";
import { OG_SIZE, OgCover, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "The IF route's title beside its cover";
export const dynamicParams = false;

export function generateStaticParams() {
  return getIfStories().map((s) => ({ story: s.story }));
}

export default async function Image({ params }: { params: Promise<{ story: string }> }) {
  const story = getIfStory((await params).story);
  const nameJa = getIfRoutes().find((r) => r.route === story?.route)?.nameJa ?? "";
  if (!story) return new Response("Not found", { status: 404 });
  const fonts = await ogFonts(`Re:Zero Re:Translated ${story.label} ${story.title}`, nameJa);

  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", background: "#f8f8fb", padding: "60px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 660, fontFamily: "Literata", color: "#666276" }}>
          <div style={{ display: "flex", fontSize: 28 }}>Re:Zero Re:Translated</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34 }}>{story.label}</div>
            <div style={{ display: "flex", marginTop: 12, fontWeight: 600, fontSize: story.title.length > 18 ? 68 : 96, lineHeight: 1.06, letterSpacing: "-0.03em", color: "#211e2e" }}>{story.title}</div>
          </div>
        </div>
        <OgCover volume={story.route} nameJa={nameJa} width={330} />
      </div>
    ),
    { ...size, fonts },
  );
}
