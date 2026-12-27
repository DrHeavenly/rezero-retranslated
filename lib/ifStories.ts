import fs from "node:fs";
import path from "node:path";
import { sourceTitle, type SearchItem } from "@/lib/chapters";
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
  /** The route it belongs to: `story` without its part number */
  route: string;
  /** Its number, where the route has several parts */
  part?: number;
  /** Display name for the story, e.g. "Pride IF" or "Mimagau IF, Part 1" */
  label: string;
  /** Full first-line heading */
  heading: string;
  /** Portion of the heading after the dash (falls back to the whole heading) */
  title: string;
  /** The title in the original */
  titleJa?: string;
  /** One- or two-sentence premise, folded away at the head of the story */
  blurb?: string;
  /** What the premise gives away, shown before it is opened */
  spoils?: string;
  body: string;
  /** Prose word count, for the length figures on the index and reading page */
  wordCount: number;
  filePath: string;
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

/** Routes published in parts. Part 1's file carries no number. */
const MULTIPART = new Set(["mimagau"]);

/**
 * What each cover says. Every sin route is titled ゼロカラ◯◯イセカイセイカツ, "◯◯ Life
 * in Another World from Zero", so the cover carries the one word that changes.
 * Drawn in a font cut to these characters: after a change, run tools/build_fonts.mjs.
 */
const COVER_NAMES_JA: Record<string, string> = {
  mimagau: "ミマガウ",
  pride: "アヤマツ",
  wrath: "オボレル",
  sloth: "ナツキ・レム",
  greed: "カサネル",
  gluttony: "ツギハグ",
  azamuku: "アザムク",
  sasageru: "ササゲル",
};

/**
 * The premise at the head of each route, behind its warning in STORY_SPOILS, so a
 * reader can see where it splits off from the main arcs before starting it. These describe the point of
 * divergence only — where in the timeline the story begins and which choice
 * goes the other way — not what follows from it.
 */
const STORY_BLURBS: Record<string, string> = {
  mimagau:
    "Arcs 1 and 2 retold with every character’s gender swapped. Subaru is summoned to Lugunica as a girl, and the silver-haired half-elf she meets in the capital is a young man.",
  pride:
    "Branches inside Arc 1. The clean escape from the Loot House never comes, and by his eighty-eighth return Subaru has stopped looking for one and started working the loop for himself.",
  wrath:
    "Branches from Arc 2, at Roswaal’s mansion. Rem dies of the Witchbeast’s curse, Subaru is blamed for it and runs, and Ram goes after him. Neither of them returns.",
  sloth:
    "Branches from Arc 3, on the day Subaru and Rem give up the fight and flee the Kingdom together. It opens eight years on, in a provincial Kararagi town.",
  greed:
    "Branches from Arc 4, at the second tea party in the Sanctuary. Subaru takes the hand Echidna offers him and signs her contract instead of refusing it.",
  gluttony:
    "Branches inside Arc 6, at the Pleiades Watchtower. Subaru loses his memories as he does in the main story, but he never recovers them and never accepts the loss.",
  azamuku:
    "Branches at the end of Arc 6, in the crossing into the Empire. Subaru, Rem and Louis come down inside the Crystal Palace grounds, and the first man he throws in with is the one on the imperial throne.",
  sasageru:
    "Branches from Arc 9, at the sealing spell cast on Subaru and Beatrice. Nobody frees them, and the two stay shut inside the black sphere until they are dug out four hundred years later.",
};

/**
 * The main-story events each premise gives away. The owner wants the event itself
 * named, so readers know exactly what they would be spoiled on before opening it.
 */
const STORY_SPOILS: Record<string, string> = {
  mimagau: "Spoils how Arc 1 begins: Subaru is summoned to another world and meets a silver-haired half-elf.",
  pride: "Spoils Arc 1: Subaru goes back in time whenever he dies, and gets out of the Loot House alive.",
  wrath: "Spoils Arc 2: a curse kills Rem in one of Subaru’s loops, and he saves her in a later one.",
  sloth: "Spoils Arc 3: Subaru asks Rem to run away with him, and she turns him down.",
  greed: "Spoils Arc 4: Echidna offers Subaru a contract, and he turns it down.",
  gluttony: "Spoils Arc 6: Subaru loses his memories, then gets them back.",
  azamuku: "Spoils the end of Arc 6: Subaru, Rem and Louis are thrown into the Vollachian Empire.",
  sasageru: "Spoils Arc 9: Subaru and Beatrice are sealed away, then freed.",
};

/** Where each route leaves the main story, for the line under its cover. */
const BRANCHES: Record<string, string> = {
  mimagau: "Arcs 1 and 2 retold",
  pride: "From Arc 1",
  wrath: "From Arc 2",
  sloth: "From Arc 3",
  greed: "From Arc 4",
  gluttony: "From Arc 6",
  azamuku: "From Arc 6",
  sasageru: "From Arc 9",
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

const capitalised = (route: string) => `${route.charAt(0).toUpperCase()}${route.slice(1)}`;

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

  const route = story.replace(/_\d+$/, "");
  const part = MULTIPART.has(route) ? Number(story.match(/_(\d+)$/)?.[1] ?? 1) : undefined;
  const label = `${capitalised(route)} IF${part ? `, Part ${part}` : ""}`;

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
    heading = label;
    bodyLines = lines;
  }
  while (bodyLines.length && bodyLines[0].trim() === "") bodyLines.shift();

  const { title } = splitHeading(heading);
  const body = bodyLines.join("\n");

  return {
    story,
    route,
    part,
    label,
    heading,
    title,
    titleJa: sourceTitle(filePath),
    blurb: STORY_BLURBS[route],
    spoils: STORY_SPOILS[route],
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
  cached = files
    .filter(isGatedFinal)
    .map(parseFile)
    .sort((a, b) => storyRank(a.story) - storyRank(b.story) || a.story.localeCompare(b.story));
  return cached;
}

export function getIfStory(story: string): IfStory | undefined {
  return getIfStories().find((s) => s.story === story.toLowerCase());
}

export interface IfRoute {
  route: string;
  /** "Pride", for lists already headed "IF routes" */
  name: string;
  /** The word on its cover */
  nameJa: string;
  /** The first part's title */
  title: string;
  /** "From Arc 4" */
  branch: string;
  parts: IfStory[];
}

/** The routes in display order, each with its parts. */
export function getIfRoutes(): IfRoute[] {
  const routes = new Map<string, IfRoute>();
  for (const story of getIfStories()) {
    const { route, title } = story;
    const known = routes.get(route);
    if (known) known.parts.push(story);
    else routes.set(route, { route, name: capitalised(route), nameJa: COVER_NAMES_JA[route] ?? "", title, branch: BRANCHES[route] ?? "IF route", parts: [story] });
  }
  return [...routes.values()];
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
