import fs from "node:fs";
import path from "node:path";

export interface SourceIdentity {
  arc: number;
  kind: "chapter" | "interlude";
  number: number;
  variant: string;
  episode: number;
  slug: string;
}

let cached: SourceIdentity[] | undefined;
let indexedText: string | undefined;

function sourceIndex(): string {
  if (indexedText !== undefined) return indexedText;
  try { indexedText = fs.readFileSync(path.join(process.cwd(), "raws_jp", "READING_ORDER.md"), "utf8"); }
  catch { indexedText = ""; }
  return indexedText;
}

/** The scraper's existing source index supplies identities and publication order. */
export function getSourceCatalog(): SourceIdentity[] {
  if (cached) return cached;
  const text = sourceIndex();
  cached = [];
  for (const row of text.split("\n")) {
    const match = row.match(/^\|\s*(\d+)\s*\|\s*(chapter|extra)\s*\|\s*`arc_(\d+)\/(?:extras\/)?arc\d+_(ch|ext)(\d+)([a-z]?)(?:_[a-z0-9_]+)?_jp\.md`/i);
    if (!match) continue;
    const [, ep, , arc, type, digits, suffix] = match;
    cached.push({ arc: Number(arc), kind: type === "ch" ? "chapter" : "interlude", number: Number(digits), variant: suffix.toLowerCase(), episode: Number(ep), slug: `${type === "ch" ? "ch" : "int"}${digits}${suffix.toLowerCase()}` });
  }
  return cached;
}

export function expectedChapters(arc: number): SourceIdentity[] {
  return getSourceCatalog().filter((item) => item.arc === arc && item.kind === "chapter");
}

export function isArcConcluded(arc: number): boolean {
  return getSourceCatalog().some((item) => item.arc > arc);
}

export function ifEpisode(story: string): number | undefined {
  if (!/^[a-z0-9_]+$/.test(story)) return undefined;
  const match = sourceIndex().match(new RegExp(`^\\|\\s*(\\d+)\\s*\\|\\s*if\\s*\\|\\s*\`if/if_${story}_jp\\.md\``, "m"));
  return match ? Number(match[1]) : undefined;
}
