import type { ArcSummary } from "@/lib/chapters";
import { IN_REVIEW_ARCS } from "@/lib/arcs";

/** "116 chapters", or "Not translated yet". */
export function chapterTotal(arc: ArcSummary): string {
  if (!arc.chapterCount) return "Not translated yet";
  return `${arc.chapterCount} ${arc.chapterCount === 1 ? "chapter" : "chapters"}`;
}

/** The line under an arc's name: "Arc 9, 59 chapters, in final review". */
export function arcFacts(arc: ArcSummary): string {
  const review = arc.chapterCount > 0 && IN_REVIEW_ARCS.has(arc.arc) ? ", in final review" : "";
  return `Arc ${arc.arc}, ${chapterTotal(arc).replace(/^N/, "n")}${review}`;
}

/** Where the translation stands, from the published finals and the raws on disk. */
export function arcStatus(arc: ArcSummary): string {
  if (arc.complete) return "Complete";
  if (arc.caughtUp) return "Caught up with the Japanese";
  const done = arc.entries.filter((e) => e.kind === "chapter").length;
  return arc.rawCount ? `${done} of ${arc.rawCount} chapters translated` : "In progress";
}
