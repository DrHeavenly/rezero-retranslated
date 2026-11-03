import fs from "node:fs";
import path from "node:path";
import { arcFullTitle, arcName, arcNameJa, arcShortTitle, LIBRARY_ARCS } from "@/lib/arcs";
import { isPublishedFinal, publicationSourcePath } from "@/lib/publicationGate";
import { countWords } from "@/lib/readingStats";
import { createHash } from "node:crypto";
import { expectedChapters, isArcConcluded } from "@/lib/sourceCatalog";
import { publicationDates } from "@/lib/publicationMetadata";
import { chapterSourceUrl } from "@/lib/source";

/**
 * Static data layer: reads accepted or explicitly approved *_final.md files at build time only.
 * Nothing here runs at request time in production — every consumer is a
 * statically generated page (see generateStaticParams in app/**).
 */

export type ChapterKind = "chapter" | "interlude";

export interface ChapterEntry {
  arc: number;
  arcSlug: string;
  kind: ChapterKind;
  number: number;
  slug: string;
  /** Full first-line heading, e.g. "Chapter 3 — The Little Girl's Cell" */
  heading: string;
  /** The part of the heading after the dash, e.g. "The Little Girl's Cell" */
  title: string;
  /** The part of the heading before the dash, e.g. "Chapter 3" */
  kindLabel: string;
  /** The chapter's own title in the Japanese source, e.g. "洗礼" */
  titleJa?: string;
  /** Markdown body, with the H1 heading line removed */
  body: string;
  /** Prose word count, for the length figures on the reading page */
  wordCount: number;
  filePath: string;
  revision: string;
  publishedAt?: string;
  revisedAt?: string;
  sourceUrl?: string;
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
  mainCount: number;
  variantCount: number;
  interludeCount: number;
  expectedCount: number;
  /** Every main chapter in the arc's raws has a published translation. */
  complete: boolean;
  entries: ChapterEntry[];
}

export interface SearchItem {
  /** Destination route for this result. */
  href: string;
  /** Small context label shown above the title, e.g. "Arc 6 · Chapter" or "IF Story". */
  context: string;
  title: string;
  /** Original title, shown beside the English in results */
  titleJa?: string;
  heading: string;
  kindLabel: string;
  /** Present for arc content; enables "6-3" style numeric lookups. */
  arc?: number;
  number?: number;
  kind?: ChapterKind;
  slug?: string;
}

const REPO_ROOT = process.cwd();
const READING_ORDER_PATH = path.join(REPO_ROOT, "raws_jp", "READING_ORDER.md");
const FILENAME_RE = /^arc(\d+)_(ch|int)(\d+[a-z]?)_final\.md$/i;
/** Archived editions are never discovered or served. */
const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "public",
  "out",
  "legacy_wct",
  "archive",
  "reviews",
  "test_renders",
]);

function walk(dir: string, out: string[]): void {
  let dirents: fs.Dirent[];
  try {
    dirents = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of dirents) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (entry.isFile() && FILENAME_RE.test(entry.name)) {
      out.push(full);
    }
  }
}

function loadPublicationOrder(): Map<string, number> {
  const order = new Map<string, number>();
  let text = "";
  try {
    text = fs.readFileSync(READING_ORDER_PATH, "utf-8");
  } catch {
    return order;
  }

  let index = 0;
  for (const match of text.matchAll(/`([^`]+_jp\.md)`/g)) {
    const basename = path.basename(match[1]);
    const chapter = basename.match(/^(arc\d+)_ch(\d+[a-z]?)_jp\.md$/i);
    const extra = basename.match(/^(arc\d+)_ext(\d+)_.*_jp\.md$/i);
    if (chapter) order.set(`${chapter[1]}_ch${chapter[2]}_final.md`.toLowerCase(), index);
    if (extra) order.set(`${extra[1]}_int${extra[2]}_final.md`.toLowerCase(), index);
    index += 1;
  }
  return order;
}

function splitHeading(heading: string): { kindLabel: string; title: string } {
  const dashMatch = heading.match(/^(.*?)\s*[—–-]\s*(.+)$/);
  if (dashMatch) {
    return { kindLabel: dashMatch[1].trim(), title: dashMatch[2].trim() };
  }
  return { kindLabel: heading, title: heading };
}

/**
 * Some finals set the whole title in quotation marks and others don't. Unless the
 * Japanese title is itself quoted, drop the wrapping marks so the library reads evenly.
 */
function unquoteTitle(title: string, titleJa?: string): string {
  if (titleJa && /^[「『"“]/.test(titleJa)) return title;
  const m = title.match(/^[“"](.+)[”"]$/);
  return m && !/[“”"]/.test(m[1]) ? m[1] : title;
}

/**
 * The source title, read from the raw associated with this published final: the first
 * line of a raw is "第七章１　『洗礼』", and the part in 『』 is the title.
 */
function sourceTitle(finalPath: string): string | undefined {
  try {
    const sourcePath = publicationSourcePath(finalPath);
    if (!sourcePath) return undefined;
    const raw = fs.readFileSync(path.join(REPO_ROOT, "raws_jp", sourcePath.slice("raws_jp/".length)), "utf-8");
    const first = raw.split(/\r?\n/).find((line) => line.trim()) ?? "";
    return first.match(/『(.+)』/)?.[1];
  } catch {
    return undefined;
  }
}

function parseFile(filePath: string): ChapterEntry {
  const basename = path.basename(filePath);
  const match = basename.match(FILENAME_RE);
  if (!match) {
    throw new Error(`Unexpected chapter filename: ${basename}`);
  }
  const arcSlug = match[1];
  const arc = parseInt(arcSlug, 10);
  const kind: ChapterKind = match[2].toLowerCase() === "ch" ? "chapter" : "interlude";
  const numberSlug = match[3];
  const number = parseInt(numberSlug, 10);
  const slug = `${match[2].toLowerCase()}${numberSlug}`;

  const raw = fs.readFileSync(filePath, "utf-8");
  const lines = raw.split(/\r?\n/);

  let headingLineIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().length === 0) continue;
    headingLineIdx = i;
    break;
  }

  let heading: string;
  let bodyLines: string[];
  if (headingLineIdx !== -1 && /^#\s+/.test(lines[headingLineIdx])) {
    heading = lines[headingLineIdx].replace(/^#\s+/, "").trim();
    bodyLines = lines.slice(headingLineIdx + 1);
  } else {
    heading = kind === "chapter" ? `Chapter ${number}` : `Interlude ${number}`;
    bodyLines = lines;
  }
  while (bodyLines.length && bodyLines[0].trim() === "") bodyLines.shift();

  const split = splitHeading(heading);
  const titleJa = sourceTitle(filePath);
  const title = unquoteTitle(split.title, titleJa);
  const kindLabel = split.kindLabel;
  if (title !== split.title) heading = `${kindLabel} — ${title}`;
  const body = bodyLines.join("\n");

  return {
    arc,
    arcSlug,
    kind,
    number,
    slug,
    heading,
    title,
    kindLabel,
    titleJa,
    body,
    wordCount: countWords(body),
    filePath: path.relative(REPO_ROOT, filePath),
    revision: createHash("sha256").update(raw).digest("hex").slice(0, 12),
    sourceUrl: chapterSourceUrl(arc, kind, number, numberSlug.match(/[a-z]$/i)?.[0] || ""),
    ...publicationDates(filePath),
  };
}

let cachedEntries: ChapterEntry[] | null = null;

export function getAllChapters(): ChapterEntry[] {
  if (cachedEntries) return cachedEntries;

  const files: string[] = [];
  walk(path.join(REPO_ROOT, "final_chapters"), files);

  const entries = files.filter(isPublishedFinal).map(parseFile);
  const publicationOrder = loadPublicationOrder();

  entries.sort((a, b) => {
    if (a.arc !== b.arc) return a.arc - b.arc;
    const aOrder = publicationOrder.get(path.basename(a.filePath).toLowerCase());
    const bOrder = publicationOrder.get(path.basename(b.filePath).toLowerCase());
    if (aOrder !== undefined && bOrder !== undefined) return aOrder - bOrder;
    if (a.number !== b.number) return a.number - b.number;
    if (a.kind !== b.kind) return a.kind === "chapter" ? -1 : 1;
    return a.filePath.localeCompare(b.filePath);
  });

  cachedEntries = entries;
  return entries;
}

export function getArcs(): ArcSummary[] {
  const all = getAllChapters();
  const byArc = new Map<number, ChapterEntry[]>();
  for (const entry of all) {
    if (!byArc.has(entry.arc)) byArc.set(entry.arc, []);
    byArc.get(entry.arc)!.push(entry);
  }
  return Array.from(new Set<number>([...LIBRARY_ARCS, ...byArc.keys()]))
    .sort((a, b) => a - b)
    .map((arc) => {
      const entries = byArc.get(arc) ?? [];
      const expected = expectedChapters(arc);
      const published = new Set(entries.filter((e) => e.kind === "chapter").map((e) => e.slug));
      return {
        arc,
        arcSlug: entries[0]?.arcSlug ?? String(arc).padStart(2, "0"),
        title: arcFullTitle(arc),
        shortTitle: arcShortTitle(arc),
        name: arcName(arc),
        nameJa: arcNameJa(arc),
        chapterCount: entries.length,
        mainCount: entries.filter((e) => e.kind === "chapter" && !/[a-z]$/i.test(e.slug)).length,
        variantCount: entries.filter((e) => e.kind === "chapter" && /[a-z]$/i.test(e.slug)).length,
        interludeCount: entries.filter((e) => e.kind === "interlude").length,
        expectedCount: expected.length,
        complete: isArcConcluded(arc) && expected.length > 0 && expected.every((e) => published.has(e.slug)),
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
  const idx = all.findIndex((e) => e.filePath === entry.filePath);
  return {
    prev: idx > 0 ? all[idx - 1] : undefined,
    next: idx >= 0 && idx < all.length - 1 ? all[idx + 1] : undefined,
  };
}

export function getSearchIndex(): SearchItem[] {
  return getAllChapters().map((e) => ({
    href: `/arc/${e.arcSlug}/${e.slug}`,
    context: `Arc ${e.arc}, ${e.kindLabel}`,
    title: e.title,
    titleJa: e.titleJa,
    heading: e.heading,
    kindLabel: e.kindLabel,
    arc: e.arc,
    number: e.number,
    kind: e.kind,
    slug: e.slug,
  }));
}

export function arcCountLabel(arc: ArcSummary): string {
  const counts = [`${arc.mainCount} chapters`];
  if (arc.variantCount) counts.push(`${arc.variantCount} B chapters`);
  if (arc.interludeCount) counts.push(`${arc.interludeCount} ${arc.interludeCount === 1 ? "interlude" : "interludes"}`);
  return counts.join(" + ");
}

export function arcVersion(arc: ArcSummary): string {
  return createHash("sha256").update(arc.entries.map((entry) => entry.revision).join(":")).digest("hex").slice(0, 12);
}
