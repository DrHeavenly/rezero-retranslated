import fs from "node:fs";
import path from "node:path";
import type { SearchItem } from "@/lib/chapters";
import { isGatedFinal } from "@/lib/publicationGate";
import { countWords } from "@/lib/readingStats";

/**
 * Static data layer for IF-route stories (alternate-timeline side stories),
 * kept entirely separate from the main-arc content in `chapters.ts`.
 *
 * One file per story, named `if_<story>_final.md`, e.g. `if_pride_final.md`.
 * The first line of each file is an H1 used as the display heading.
 *
 * Everything here runs at build time only; each consumer is statically
 * generated (see generateStaticParams in app/if/**).
 */

export interface IfStory {
  story: string;
  /** Display name for the story, e.g. "Pride IF" */
  label: string;
  /** Full first-line heading */
  heading: string;
  /** Portion of the heading after the dash (falls back to the whole heading) */
  title: string;
  /** One- or two-sentence premise, shown on the index before the reader commits to a story */
  blurb?: string;
  body: string;
  /** Prose word count, for the length figures on the index and reading page */
  wordCount: number;
  filePath: string;
}

const REPO_ROOT = process.cwd();
const FILENAME_RE = /^if_([a-z0-9]+)_final\.md$/i;
/** `legacy_wct` holds the retired WCT-derived renders; they are kept for reference, never served. */
const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "public",
  "out",
  "legacy_wct",
  "reviews",
]);

/** Known display labels; unknown slugs fall back to a derived label. */
const STORY_LABELS: Record<string, string> = {
  azamuku: "Azamuku IF",
  gluttony: "Gluttony IF",
  greed: "Greed IF",
  mimagau: "Mimagau IF",
  pride: "Pride IF",
  sasageru: "Sasageru IF",
  sloth: "Sloth IF",
  wrath: "Wrath IF",
};

/**
 * Branch-point lines for the index, so a reader can see where each route
 * splits off from the main arcs before opening it. These describe the point of
 * divergence only — where in the timeline the story begins and which choice
 * goes the other way — not what follows from it.
 */
const STORY_BLURBS: Record<string, string> = {
  azamuku:
    "Branches from Arc 7, at the start of Subaru's time in the Vollachian Empire — from the moment he is stranded there, with deception rather than force as the way through.",
  gluttony:
    "Branches from the close of Arc 6, in the aftermath of the Pleiades Watchtower, and opens on the memory loss Subaru carries out of it.",
  greed:
    "Branches from Arc 4, at Echidna's tea party in the Sanctuary — from the moment Subaru takes the hand she offers instead of refusing it.",
  mimagau:
    "Branches from the very first moment of Arc 1, at the summoning itself: Subaru arrives in Lugunica as a girl, and the roles of that first meeting are reversed.",
  pride:
    "Branches from Arc 1, during Subaru's first days in the capital — from the point where he turns down the help offered to him.",
  sasageru:
    "Stands apart from the main arcs entirely: an alternate world where Subaru and Beatrice travel under a vow that no name may be spoken aloud.",
  sloth:
    "Branches from Arc 3, before the return to the capital — from the moment Subaru asks Rem to leave everything behind and run away with him.",
  wrath:
    "Branches from Arc 2, at Roswaal's mansion — from the point where Subaru flees instead of reaching out to Rem.",
};

function storyLabel(story: string): string {
  return STORY_LABELS[story.toLowerCase()] ?? `${story.charAt(0).toUpperCase()}${story.slice(1)} IF`;
}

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

function splitHeading(heading: string): { title: string } {
  const dashMatch = heading.match(/^(.*?)\s*[—–-]\s*(.+)$/);
  if (dashMatch) return { title: dashMatch[2].trim() };
  return { title: heading };
}

function parseFile(filePath: string): IfStory {
  const basename = path.basename(filePath);
  const match = basename.match(FILENAME_RE);
  if (!match) throw new Error(`Unexpected IF filename: ${basename}`);
  const story = match[1].toLowerCase();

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
    heading = storyLabel(story);
    bodyLines = lines;
  }
  while (bodyLines.length && bodyLines[0].trim() === "") bodyLines.shift();

  const { title } = splitHeading(heading);
  const body = bodyLines.join("\n");

  return {
    story,
    label: storyLabel(story),
    heading,
    title,
    blurb: STORY_BLURBS[story],
    body,
    wordCount: countWords(body),
    filePath: path.relative(REPO_ROOT, filePath),
  };
}

let cached: IfStory[] | null = null;

export function getIfStories(): IfStory[] {
  if (cached) return cached;
  const files: string[] = [];
  walk(path.join(REPO_ROOT, "final_if_routes"), files);
  cached = files.filter(isGatedFinal).map(parseFile).sort((a, b) => a.story.localeCompare(b.story));
  return cached;
}

export function getIfStory(story: string): IfStory | undefined {
  return getIfStories().find((s) => s.story === story.toLowerCase());
}

export function getIfSearchIndex(): SearchItem[] {
  return getIfStories().map((s) => ({
    href: `/if/${s.story}`,
    context: "IF Story",
    title: s.label,
    heading: s.heading,
    kindLabel: "IF Story",
  }));
}
