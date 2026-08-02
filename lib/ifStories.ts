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
 * Premise lines for the index, so a reader can choose a route without opening
 * it first. Each is drawn from the opening movement of the rendered story
 * only — enough to say what the divergence *is*, and no further into the plot
 * than the story itself gets in its first few scenes.
 */
const STORY_BLURBS: Record<string, string> = {
  azamuku:
    "Stranded in Vollachia with danger closing in, Subaru discovers that strength is not the only way to survive. Azamuku IF follows the path that opens when his sharpest weapon is a convincing lie.",
  gluttony:
    "After losing his memories in the Pleiades Watchtower, Subaru is left with a question no one else can answer for him: who is Natsuki Subaru? Gluttony IF follows his desperate search for a self he can believe in.",
  greed:
    "At the Sanctuary, Echidna offers Subaru her hand and a way forward. Greed IF asks what kind of future begins if he accepts—and whether reaching the best possible result can ever be enough.",
  mimagau:
    "Natsuki Subaru is summoned to another world as a girl, and the first person to reach for her is a half-elf youth who gives a name that is not his. Mimagau IF retells those first days with every role turned around, and asks what changes when the one being saved is the one doing the saving.",
  pride:
    "Pride IF begins with Subaru refusing the help that could have changed his first days in Lugunica. It follows the road opened by stubbornness, obsession, and a promise he will not abandon.",
  sasageru:
    "In a world gripped by unnatural winter, Subaru and Beatrice travel north under a strange rule: no names spoken aloud. Sasageru IF is a cold, dreamlike journey about promises, memory, and what people offer for one another.",
  sloth:
    "When staying in Lugunica feels impossible, Subaru asks Rem to leave it all behind with him. Sloth IF follows the quiet, uncertain life that might begin when two people choose escape over the battle waiting for them.",
  wrath:
    "A choice to flee rather than reach out sets Subaru on a path ruled by mistrust. Wrath IF asks what remains of a person when safety means keeping everyone else at arm's length.",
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
