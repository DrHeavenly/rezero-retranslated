/**
 * Test renders — unpublished pipeline output, and the model comparisons built on it.
 *
 * `test_renders/<variant>/<chapter>.md` is the only storage. A variant folder is one
 * model at one reasoning effort running the project's own pipeline over one raw, so
 * the only thing that differs between two folders is the model that did the work.
 *
 * Nothing here is a final and nothing here publishes: `test_renders` is in
 * `lib/chapters.ts`'s IGNORE_DIRS, so a file named `*_final.md` inside it is still
 * invisible to the library, the search index, and the sitemap.
 *
 * Alignment is exact, not heuristic. `structure_gate.py` requires every candidate to
 * match its raw paragraph for paragraph and divider for divider, so paragraph index N
 * is the same paragraph in the Japanese and in every variant. That is what makes a
 * row-by-row comparison honest: nothing is being matched up by guesswork.
 */
import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";

const REPO = process.cwd();
const RENDERS = path.join(REPO, "test_renders");

/**
 * Test renders never publish. Every page under `/test-renders` calls this first, before
 * it reads a file or builds any JSX.
 *
 * A guard in `app/test-renders/layout.tsx` alone is not enough: `notFound()` in a layout
 * sets the response to 404, but the page component still runs and its output is still
 * serialized into the flight payload embedded in that 404 response. The prerendered
 * `/test-renders` index leaked its variant and file listing exactly that way. Bailing at
 * the top of the page means there is nothing to serialize.
 *
 * The gate is the build mode, not the host, so it holds on Vercel, on previews, and on
 * any other production build. `npm run dev` is unaffected. To read a production build
 * locally, set `ALLOW_TEST_RENDERS=1` for that run.
 */
export function assertTestRendersViewable(): void {
  if (process.env.NODE_ENV === "production" && !process.env.ALLOW_TEST_RENDERS) notFound();
}

export interface VariantSpec {
  /** Folder under `test_renders/`. */
  slug: string;
  model: string;
  effort: "medium" | "high";
  /** How this text was produced, shown so a reader knows what is being compared. */
  provenance: string;
  /**
   * Anything that weakens this arm's independence. Recorded on the page rather than
   * in a commit message: a comparison whose premise is that no arm saw another's work
   * has to publish the places where that held less than perfectly.
   */
  caveat?: string;
}

export interface ComparisonSpec {
  id: string;
  /** Where the chapter sits in the work, e.g. "Arc 7, Chapter 1". */
  label: string;
  /** Basename of the chapter file inside each variant folder. */
  file: string;
  /** Repo-relative path to the Japanese source. */
  raw: string;
  /** What this particular comparison is holding constant, in one sentence. */
  question: string;
}

/**
 * The declared comparisons. A variant with no file on disk yet renders as a pending
 * column rather than vanishing — a comparison that silently drops its missing arms
 * reads as complete when it is not.
 */
export const RENDER_COMPARISONS: ComparisonSpec[] = [
  {
    id: "arc7-ch001",
    label: "Arc 7, Chapter 1",
    file: "arc07_ch001_final.md",
    raw: "raws_jp/arc_7/arc07_ch001_jp.md",
    question:
      "One chapter, one set of rules, four runs. Every arm read the same Japanese raw and the same style sheet, translated it, then revised it against the source; none of them saw another arm's work.",
  },
];

export const COMPARISON_VARIANTS: VariantSpec[] = [
  {
    slug: "fable-5-medium",
    model: "Fable 5",
    effort: "medium",
    provenance: "The gated Arc 7 chapter 1 currently standing in final_chapters.",
  },
  {
    slug: "sonnet-5-medium",
    model: "Sonnet 5",
    effort: "medium",
    provenance: "Translate then revise, run fresh for this comparison.",
  },
  {
    slug: "opus-5-medium",
    model: "Opus 5",
    effort: "medium",
    provenance: "Translate then revise, run fresh for this comparison.",
    caveat:
      "Same defect as the high arm, independently: a terminology grep for 三白眼 was not scoped away from final_chapters, and returned two sentences of the Fable 5 arm before translation began. It reports that it did not open the file and settled on a different rendering. Translation and revision also ran in one context here rather than two, so the revision is a self-revision.",
  },
  {
    slug: "opus-5-high",
    model: "Opus 5",
    effort: "high",
    provenance: "Translate then revise, run fresh for this comparison.",
    caveat:
      "The translator disclosed that a terminology grep it ran was not scoped to its own file and returned roughly three short fragments of the Fable 5 arm. It reports that it did not open that file and worded away from what it saw. Small, but this arm is not perfectly blind and the others are.",
  },
];

export interface VariantStats {
  paragraphs: number;
  words: number;
  chars: number;
  /** English characters per Japanese character — the checker's DL-0022 diagnostic. */
  ratio: number;
}

/**
 * `check_render.py`'s ratio, reproduced exactly rather than approximated: English body
 * length counted with its spaces, over the raw body's non-whitespace character count.
 * The 2.2–3.0 band was calibrated on that measurement, so computing it any other way
 * here would print a number that disagrees with the tool the band belongs to.
 */
function bodyText(text: string): string {
  return text.split("\n").slice(1).join("\n");
}

function nonSpaceLength(text: string): number {
  return text.replace(/\s/g, "").length;
}

export interface VariantColumn extends VariantSpec {
  present: boolean;
  /** The translated H1, once a file exists. */
  title: string | null;
  /** Body paragraphs, index-aligned with the raw. */
  blocks: string[];
  stats: VariantStats | null;
  /** Set when a file exists but does not line up with the raw paragraph for paragraph. */
  misaligned: boolean;
}

export interface LoadedComparison {
  spec: ComparisonSpec;
  rawTitle: string;
  rawBlocks: string[];
  jpChars: number;
  columns: VariantColumn[];
}

/**
 * Paragraph blocks, title line dropped — the same split `structure_gate.py` counts on,
 * which takes line 1 as the title unconditionally. Finals mark it up as an H1; the raws
 * carry it as plain text (`第七章 １　『洗礼』`), so keying on `# ` would leave the raw's
 * title in the body and knock every row one out of alignment.
 */
function splitBlocks(text: string): { title: string | null; blocks: string[] } {
  const lines = text.split("\n");
  const first = lines[0] ?? "";
  const title = (first.startsWith("# ") ? first.slice(2) : first).trim() || null;
  const body = lines.slice(1).join("\n").trim();
  const blocks = body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return { title, blocks };
}

function readFileOrNull(p: string): string | null {
  try {
    return fs.readFileSync(p, "utf8");
  } catch {
    return null;
  }
}

export function loadComparison(id: string): LoadedComparison | null {
  const spec = RENDER_COMPARISONS.find((c) => c.id === id);
  if (!spec) return null;

  const rawText = readFileOrNull(path.join(REPO, spec.raw));
  if (rawText === null) return null;
  const raw = splitBlocks(rawText);
  const jpChars = nonSpaceLength(bodyText(rawText));

  const columns: VariantColumn[] = COMPARISON_VARIANTS.map((v) => {
    const text = readFileOrNull(path.join(RENDERS, v.slug, spec.file));
    if (text === null) {
      return { ...v, present: false, title: null, blocks: [], stats: null, misaligned: false };
    }
    const { title, blocks } = splitBlocks(text);
    const chars = bodyText(text).length;
    return {
      ...v,
      present: true,
      title,
      blocks,
      misaligned: blocks.length !== raw.blocks.length,
      stats: {
        paragraphs: blocks.length,
        words: blocks.join(" ").split(/\s+/).filter(Boolean).length,
        chars,
        ratio: jpChars ? chars / jpChars : 0,
      },
    };
  });

  return { spec, rawTitle: raw.title ?? "", rawBlocks: raw.blocks, jpChars, columns };
}
