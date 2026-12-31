import fs from "node:fs";
import path from "node:path";

/**
 * What the site needs to know about the Japanese raws, from data/sources.json, which
 * tools/build_sources_index.mjs writes from raws_jp/. The raws themselves are not in git.
 */
interface SourceInfo {
  episode?: number;
  titleJa?: string;
  sha256: string;
}

interface SourcesIndex {
  schema: number;
  chapterCounts: Record<string, number>;
  sources: Record<string, SourceInfo>;
}

let index: SourcesIndex | undefined;
function sourcesIndex(): SourcesIndex {
  return index ??= JSON.parse(fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "sources.json"), "utf-8"));
}

export function sourceInfo(sourcePath: string): SourceInfo {
  const info = sourcesIndex().sources[sourcePath];
  if (!info) throw new Error(`${sourcePath} is missing from data/sources.json. Run: node tools/build_sources_index.mjs`);
  return info;
}

/** How many main chapters the arc has in the raws, or 0 where none are recorded. */
export function rawChapterCount(arc: number): number {
  return sourcesIndex().chapterCounts[String(arc)] ?? 0;
}
