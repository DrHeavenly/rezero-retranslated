import fs from "node:fs";
import path from "node:path";
import { publicationSourcePath } from "@/lib/publicationGate";
import { countWords } from "@/lib/readingStats";
import { SOURCE_WORK_URL } from "@/lib/source";
import { sourceInfo } from "@/lib/sources";

/**
 * Reads published finals, for the arcs (lib/chapters.ts) and the IF routes
 * (lib/ifStories.ts). Build time only: every page that uses them is static.
 */

const REPO_ROOT = process.cwd();

export interface Final {
  /** Its path in the repository */
  filePath: string;
  /** The first line, e.g. "Chapter 3 — The Little Girl’s Cell", without emphasis marks */
  heading: string;
  /** The heading before the dash, "Chapter 3", and after it, "The Little Girl’s Cell" */
  kindLabel: string;
  title: string;
  /** The title in the Japanese source, e.g. "洗礼" */
  titleJa?: string;
  /** Markdown under the heading */
  body: string;
  wordCount: number;
  /** Its place in the Japanese, in Syosetu's episode numbers */
  episode: number;
  /** That episode's page */
  sourceUrl: string;
}

function readFinal(filePath: string, sourcePath: string): Final {
  const [, h1, body] = fs.readFileSync(path.join(/*turbopackIgnore: true*/ REPO_ROOT, filePath), "utf-8").match(/^\s*# +(.+)\n\s*([^]*)$/) ?? [];
  if (!h1) throw new Error(`${filePath} has no heading`);
  // Titles are shown as plain text, so emphasis marks come off ("The *Sparka*").
  const heading = h1.replace(/\*/g, "").trim();
  const [, kindLabel, title] = heading.match(/^(.*?)\s*[—–-]\s*(.+)$/) ?? [heading, heading, heading];
  const { titleJa, episode } = sourceInfo(sourcePath);
  if (episode === undefined) throw new Error(`${sourcePath} has no episode in raws_jp/READING_ORDER.md`);
  return { filePath, heading, kindLabel, title, titleJa, body, wordCount: countWords(body), episode, sourceUrl: `${SOURCE_WORK_URL}${episode}/` };
}

/** Every published final in a folder whose name matches, with the parts of its name. */
export function readFinals(folder: string, name: RegExp): { final: Final; match: RegExpMatchArray }[] {
  return fs.readdirSync(path.join(/*turbopackIgnore: true*/ REPO_ROOT, folder), { recursive: true, encoding: "utf-8" }).flatMap((file) => {
    const match = path.basename(file).match(name);
    const filePath = path.posix.join(folder, file);
    const sourcePath = match && publicationSourcePath(path.join(/*turbopackIgnore: true*/ REPO_ROOT, filePath));
    return sourcePath ? [{ final: readFinal(filePath, sourcePath), match }] : [];
  });
}
