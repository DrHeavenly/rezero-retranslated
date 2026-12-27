import fs from "node:fs";
import path from "node:path";
import { arcFullTitle, arcName, arcNameJa, arcShortTitle, LIBRARY_ARCS, ONGOING_ARCS } from "@/lib/arcs";
import { readFinals, type Final } from "@/lib/finals";

/** The main story: published chapters and the arcs they make up. Build time only. */

export interface ChapterEntry extends Final {
  arc: number;
  arcSlug: string;
  kind: "chapter" | "interlude";
  number: number;
  slug: string;
}

export interface ArcSummary {
  arc: number;
  arcSlug: string;
  /** "Arc 6: The Pleiades Watchtower", or "Arc 6" where no name is recorded */
  title: string;
  /** "Arc 6" — for breadcrumbs and back-links */
  shortTitle: string;
  /** The arc's name alone, e.g. "The Pleiades Watchtower" */
  name?: string;
  /** The arc's Japanese title, e.g. "狼の国" */
  nameJa?: string;
  chapterCount: number;
  /** Main chapters in the arc's raws, including A/B variants. */
  rawCount: number;
  /** Every main chapter in the arc's raws has a published translation. */
  caughtUp: boolean;
  /** The Japanese arc is still being serialized. */
  ongoing: boolean;
  /** Caught up with an arc whose Japanese has finished. */
  complete: boolean;
  entries: ChapterEntry[];
}

const FILENAME_RE = /^arc(\d+)_(ch|int)(\d+[a-z]?)_final\.md$/i;

/**
 * Some finals set the whole title in quotation marks and others don't. Unless the
 * Japanese title is itself quoted, drop the wrapping marks so the library reads evenly.
 */
function unquoteTitle(title: string, titleJa?: string): string {
  if (titleJa && /^[「『"“]/.test(titleJa)) return title;
  const m = title.match(/^[“"](.+)[”"]$/);
  return m && !/[“”"]/.test(m[1]) ? m[1] : title;
}

/** How many main chapters the arc has in raws_jp, or 0 where none are on disk. */
function rawChapterCount(arc: number): number {
  try {
    return fs.readdirSync(path.join(process.cwd(), "raws_jp", `arc_${arc}`)).filter((name) => /^arc\d+_ch\d+[a-z]?_jp\.md$/i.test(name)).length;
  } catch {
    return 0;
  }
}

let chapters: ChapterEntry[] | undefined;

/** Every published chapter, in the order the Japanese was. */
export function getAllChapters(): ChapterEntry[] {
  return chapters ??= readFinals("final_chapters", FILENAME_RE).map(({ final, match: [, arcSlug, type, number] }): ChapterEntry => {
    const title = unquoteTitle(final.title, final.titleJa);
    return {
      ...final,
      title,
      heading: title === final.title ? final.heading : `${final.kindLabel} — ${title}`,
      // Some source titles are already English. Don't show the same title twice.
      titleJa: final.titleJa?.normalize("NFKC").toLowerCase() === title.normalize("NFKC").toLowerCase() ? undefined : final.titleJa,
      arc: Number(arcSlug),
      arcSlug,
      kind: type.toLowerCase() === "ch" ? "chapter" : "interlude",
      number: parseInt(number, 10),
      slug: `${type}${number}`.toLowerCase(),
    };
  }).sort((a, b) => a.arc - b.arc || a.episode - b.episode);
}

let arcs: ArcSummary[] | undefined;

export function getArcs(): ArcSummary[] {
  return arcs ??= [...new Set<number>([...LIBRARY_ARCS, ...getAllChapters().map((e) => e.arc)])].sort((a, b) => a - b).map((arc) => {
    const entries = getAllChapters().filter((e) => e.arc === arc);
    const rawCount = rawChapterCount(arc);
    const caughtUp = rawCount > 0 && entries.filter((e) => e.kind === "chapter").length >= rawCount;
    const ongoing = ONGOING_ARCS.has(arc);
    return {
      arc,
      arcSlug: entries[0]?.arcSlug ?? String(arc).padStart(2, "0"),
      title: arcFullTitle(arc),
      shortTitle: arcShortTitle(arc),
      name: arcName(arc),
      nameJa: arcNameJa(arc),
      chapterCount: entries.length,
      rawCount,
      caughtUp,
      ongoing,
      complete: caughtUp && !ongoing,
      entries,
    };
  });
}

export function getArcBySlug(arcSlug: string): ArcSummary | undefined {
  return getArcs().find((a) => a.arcSlug === arcSlug || String(a.arc) === arcSlug);
}

export function getChapter(arcSlug: string, slug: string): ChapterEntry | undefined {
  return getAllChapters().find(
    (e) => (e.arcSlug === arcSlug || String(e.arc) === arcSlug) && e.slug === slug,
  );
}

export function getAdjacentChapters(entry: ChapterEntry): {
  prev?: ChapterEntry;
  next?: ChapterEntry;
} {
  const all = getAllChapters();
  const at = all.indexOf(entry);
  return { prev: all[at - 1], next: all[at + 1] };
}
