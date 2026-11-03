import fs from "node:fs";
import path from "node:path";
import type { SearchItem } from "@/lib/chapters";
import { isGatedFinal } from "@/lib/publicationGate";
import { countWords } from "@/lib/readingStats";
import { createHash } from "node:crypto";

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
  revision: string;
}

const REPO_ROOT = process.cwd();
const FILENAME_RE = /^if_([a-z0-9_]+)_final\.md$/i;
/** Archived editions are never discovered or served. */
const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "public",
  "out",
  "archive",
  "legacy_wct",
  "reviews",
]);

/** Known display labels; unknown slugs fall back to a derived label. */
const STORY_LABELS: Record<string, string> = {
  azamuku: "Azamuku IF",
  gluttony: "Gluttony IF",
  greed: "Greed IF",
  mimagau: "Mimagau IF · Part 1",
  mimagau_2: "Mimagau IF · Part 2",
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
    "Branches at the very end of Arc 6, in the crossing into the Empire: the shadow sets Subaru, Rem and Louis down inside the grounds of the Crystal Palace rather than out in the countryside, so the first man he throws in with is the one seated on the imperial throne.",
  gluttony:
    "Branches inside Arc 6, at the Pleiades Watchtower: Subaru loses his name and his memories exactly as he does in the main line, and this time never recovers them—and never accepts the loss.",
  greed:
    "Branches from Arc 4, at the second tea party in the Sanctuary: Subaru takes the hand Echidna offers him and signs her contract instead of refusing it.",
  mimagau:
    "Not a branch but a retelling: Arcs 1 and 2 run again from the first minute with every role's gender turned around. Subaru is summoned to Lugunica as a girl, and the silver-haired half-elf she meets in the capital is a young man.",
  pride:
    "Branches inside Arc 1 and never rejoins: the clean escape from the loot house never comes, and by his eighty-eighth return to the checkpoint Subaru has stopped looking for one and started working the loop for himself.",
  sasageru:
    "Branches from Arc 9, at the sealing spell cast on Subaru and Beatrice: it succeeds. The two are shut inside the black sphere, dropped into the Mogorade Great Vent, and dug out again four hundred years later.",
  sloth:
    "Branches from Arc 3, on the day Subaru and Rem give up the fight and flee the Kingdom together. The story never shows that day or says what they left behind; it opens eight years on, in a provincial Kararagi town.",
  wrath:
    "Branches from Arc 2, at Roswaal's mansion: Rem dies of the witchbeast's curse, Subaru is held to blame for it and runs rather than stay to answer, Ram goes after him, and neither of them returns.",
};

/**
 * Display order for the index: chronological by where each route leaves the
 * main line, not alphabetical. `mimagau` re-runs Arcs 1–2 from the summoning
 * itself, so it sits ahead of the Arc 1 branch. Unknown slugs sort last,
 * alphabetically among themselves.
 */
const STORY_ORDER = [
  "mimagau",
  "mimagau_2",
  "pride",
  "wrath",
  "sloth",
  "greed",
  "gluttony",
  "azamuku",
  "sasageru",
];

function storyRank(story: string): number {
  const idx = STORY_ORDER.indexOf(story);
  return idx === -1 ? STORY_ORDER.length : idx;
}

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
    blurb: STORY_BLURBS[story.replace(/_\d+$/, "")],
    body,
    wordCount: countWords(body),
    filePath: path.relative(REPO_ROOT, filePath),
    revision: createHash("sha256").update(raw).digest("hex").slice(0, 12),
  };
}

let cached: IfStory[] | null = null;

export function getIfStories(): IfStory[] {
  if (cached) return cached;
  const files: string[] = [];
  walk(path.join(REPO_ROOT, "final_if_routes"), files);
  cached = files
    .filter(isGatedFinal)
    .map(parseFile)
    .sort((a, b) => storyRank(a.story) - storyRank(b.story) || a.story.localeCompare(b.story));
  return cached;
}

export function getIfStory(story: string): IfStory | undefined {
  return getIfStories().find((s) => s.story === story.toLowerCase());
}

export function getIfSearchIndex(): SearchItem[] {
  return getIfStories().map((s) => ({
    href: `/if/${s.story}`,
    context: "IF route",
    title: s.label,
    heading: s.heading,
    kindLabel: "IF Story",
  }));
}
