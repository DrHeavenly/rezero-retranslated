import { ImageResponse } from "next/og";
import { getArcs } from "@/lib/chapters";
import { buildEpub, COVER_SIZE, epubFile } from "@/lib/epub";
import { OgCover, ogFonts } from "@/lib/og";

// Built with the site, so each book always matches the published chapters.
export const dynamic = "force-static";
export const dynamicParams = false;

const withChapters = () => getArcs().filter((arc) => arc.entries.length);

export function generateStaticParams() {
  return withChapters().map((arc) => ({ file: epubFile(arc) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const arc = withChapters().find((a) => epubFile(a) === file);
  if (!arc) return new Response("Not found", { status: 404 });

  const nameJa = arc.nameJa ?? "";
  const cover = new ImageResponse(
    <div style={{ display: "flex" }}><OgCover volume={arc.arc} nameJa={nameJa} width={COVER_SIZE.width} square /></div>,
    { ...COVER_SIZE, fonts: await ogFonts("Re:Zero", nameJa) },
  );
  const book = buildEpub(arc, Buffer.from(await cover.arrayBuffer()));
  return new Response(new Uint8Array(book), {
    headers: { "Content-Type": "application/epub+zip", "Content-Disposition": `attachment; filename="${file}"` },
  });
}
