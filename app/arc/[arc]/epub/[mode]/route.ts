import { getArcs, getArcBySlug, arcVersion } from "@/lib/chapters";
import { makeEpub } from "@/lib/epub";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return getArcs().filter((arc) => arc.entries.length).flatMap((arc) => ["full", "numbered"].map((mode) => ({ arc: arc.arcSlug, mode }))); }

export async function GET(_request: Request, { params }: { params: Promise<{ arc: string; mode: string }> }) {
  const { arc: slug, mode } = await params;
  const arc = getArcBySlug(slug);
  if (!arc?.entries.length || !["full", "numbered"].includes(mode)) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(makeEpub(arc, mode === "numbered")), { headers: { "Content-Type": "application/epub+zip", "Content-Disposition": `attachment; filename="rezero-arc-${arc.arcSlug}-${arcVersion(arc)}${mode === "numbered" ? "-numbered" : ""}.epub"`, "Cache-Control": "public, max-age=3600" } });
}
