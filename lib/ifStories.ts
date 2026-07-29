import fs from "node:fs";
import path from "node:path";
import type { SearchItem } from "@/lib/chapters";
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
]);

/** Known display labels; unknown slugs fall back to a derived label. */
const STORY_LABELS: Record<string, string> = {
  gluttony: "Gluttony IF",
  greed: "Greed IF",
  pride: "Pride IF",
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
    "Dropped alone into the Vollachian Empire, beside a Rem who has never met him, Subaru finds that Return by Death buys him almost nothing — every restart ends against some champion he has no hope of touching. What is left to him is a lie, and the question of how long one man can hold one.",
  gluttony:
    "A Subaru with no name and no past of his own, assembling a person out of borrowed fragments in the Pleiades Watchtower. Elsewhere, a fourteen-year-old girl is asked whether she knows his name, and cannot make herself answer.",
  greed:
    "Subaru took the witch's hand in the Sanctuary, and now Echidna shares his waking hours. Everyone he loves has been saved, exactly and completely, at a price he has arranged so that he never has to look at it directly.",
  pride:
    "The loops have burned everything soft out of him. This Subaru has stopped counting his own deaths, and has worked out that the fastest road to saving one person runs straight through everybody else — far enough that he claims the Witch Cult's vacant seat of Pride for himself.",
  sasageru:
    "Emilia has frozen the Agzad Canyon solid and shut out the world, the Kingdom of Lugunica has fallen, and the Witch of Melancholy holds the glacier against all comers. Subaru and Beatrice go north regardless, under a vow never to speak anyone's name aloud.",
  wrath:
    "Subaru fled the manor and came back two years later at the head of a criminal society, holding the weaknesses of half the world. He is courteous, apologetic and absolute, and he can no longer see any colour in a person he does not trust.",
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
  walk(REPO_ROOT, files);
  cached = files.map(parseFile).sort((a, b) => a.story.localeCompare(b.story));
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
