import { ImageResponse } from "next/og";
import { getArcs } from "@/lib/chapters";
import { arcBook, buildEpub, COVER_SIZE, epubFile, ifBook, ifEpubFile } from "@/lib/epub";
import { getIfRoutes } from "@/lib/ifStories";
import { OgCover, ogFonts } from "@/lib/og";

// Built with the site, so each book always matches the published chapters.
export const dynamic = "force-static";
export const dynamicParams = false;

const books = () => new Map([
  ...getArcs().filter((arc) => arc.entries.length).map((arc) => [epubFile(arc), arcBook(arc)] as const),
  ...getIfRoutes().map((route) => [ifEpubFile(route.route), ifBook(route)] as const),
]);

export function generateStaticParams() {
  return [...books().keys()].map((file) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const book = books().get(file);
  if (!book) return new Response("Not found", { status: 404 });

  const { volume, nameJa } = book;
  const cover = new ImageResponse(
    <div style={{ display: "flex" }}><OgCover volume={volume} nameJa={nameJa} width={COVER_SIZE.width} square /></div>,
    { ...COVER_SIZE, fonts: await ogFonts("Re:Zero", nameJa) },
  );
  const epub = buildEpub(book, Buffer.from(await cover.arrayBuffer()));
  return new Response(new Uint8Array(epub), {
    headers: { "Content-Type": "application/epub+zip", "Content-Disposition": `attachment; filename="${file}"` },
  });
}
