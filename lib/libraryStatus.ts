import type { ArcSummary } from "@/lib/chapters";

/** "116 chapters", or "Not translated yet". */
export function chapterTotal(arc: ArcSummary): string {
  if (!arc.chapterCount) return "Not translated yet";
  return `${arc.chapterCount} ${arc.chapterCount === 1 ? "chapter" : "chapters"}`;
}

/** Where the translation stands, from the published finals and the raws on disk. */
export function arcStatus(arc: ArcSummary): string {
  if (arc.complete) return "Complete";
  if (arc.caughtUp) return "Caught up with the Japanese";
  const done = arc.entries.filter((e) => e.kind === "chapter").length;
  return arc.rawCount ? `${done} of ${arc.rawCount} chapters translated` : "In progress";
}
