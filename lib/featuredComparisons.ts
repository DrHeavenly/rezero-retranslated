// The five passages that lead /compare.
//
// The one criterion is legibility: in each of these the existing English is hard to read or does
// not parse at all, and the difference is visible to someone who knows no Japanese. Recognition of
// the scene is not a factor — a famous moment translated adequately teaches the reader nothing.
//
// They deliberately span the three scales at which the problem shows up: a single sentence
// (a6-010, a6-016), a line of dialogue (a6-ch64, a6-ch71), and a full paragraph of narration
// (a6-ch28). No label tells the reader what to notice; the panels do that.
//
// Entries are referenced by id from the two full sets rather than copied, so the text on this page
// can never drift from the text on the section pages.

import { comparisons, sourceFor } from "@/lib/comparisons";
import { ifComparisons, ifRouteMeta } from "@/lib/ifComparisons";

export type FeaturedRef = {
  /** id in `comparisons` (Arc 6) or `ifComparisons` (IF routes). */
  id: string;
  set: "arc6" | "if";
};

export const FEATURED: FeaturedRef[] = [
  // A sentence: "the lustre bolted through the sky ... its aim unchangingly".
  { id: "a6-010-significant", set: "arc6" },
  // A sentence whose middle clause has no grammatical anchor at all.
  { id: "a6-016-notable", set: "arc6" },
  // Dialogue: a split compound yields "a twisted with willpower kinda brat".
  { id: "a6-ch64-n1", set: "arc6" },
  // Dialogue at paragraph length: a condemnation turned into a permission.
  { id: "a6-ch71-s1", set: "arc6" },
  // A paragraph of narration in which the sword stroke becomes "an artistic mistake".
  { id: "a6-ch28-n1", set: "arc6" },
];

export type ResolvedFeatured = {
  id: string;
  /** Absent where the source entry has no curated label; the card then shows only the context line. */
  moment?: string;
  contextLabel: string;
  contextHref: string;
  japanese: string;
  wct: string;
  wctLabel?: string;
  ours: string;
  note: string;
};

/**
 * Resolve the references against the real data. Throws on a bad id rather than silently
 * dropping a card — a missing showcase entry should fail the build, not disappear from the page.
 */
export function resolveFeatured(): ResolvedFeatured[] {
  return FEATURED.map((ref) => {
    if (ref.set === "arc6") {
      const c = comparisons.find((x) => x.id === ref.id);
      if (!c) throw new Error(`Featured comparison not found in Arc 6 set: ${ref.id}`);
      return {
        id: c.id,
        moment: c.moment,
        contextLabel: `Arc 6, chapter ${c.chapter} — ${c.chapterTitle}`,
        contextHref: `/arc/06/ch${String(c.chapter).padStart(3, "0")}`,
        japanese: c.japanese,
        wct: c.wct,
        wctLabel: sourceFor(c.chapter),
        ours: c.ours,
        note: c.note,
      };
    }
    const c = ifComparisons.find((x) => x.id === ref.id);
    if (!c) throw new Error(`Featured comparison not found in IF set: ${ref.id}`);
    const meta = ifRouteMeta(c.story);
    return {
      id: c.id,
      moment: c.moment,
      contextLabel: meta?.label ?? c.story,
      contextHref: `/if/${c.story}`,
      japanese: c.japanese,
      wct: c.wct,
      wctLabel: meta?.translator ?? undefined,
      ours: c.ours,
      note: c.note,
    };
  });
}
