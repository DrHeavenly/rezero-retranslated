import type { ArcSummary } from "@/lib/chapters";

/** "Arc 7", "Arcs 7–9", or "Arcs 7, 8 and 10". */
function arcList(arcs: number[]): string {
  if (arcs.length === 1) return `Arc ${arcs[0]}`;
  const contiguous = arcs.every((n, i) => i === 0 || n === arcs[i - 1] + 1);
  if (contiguous) return `Arcs ${arcs[0]}–${arcs[arcs.length - 1]}`;
  return `Arcs ${arcs.slice(0, -1).join(", ")} and ${arcs[arcs.length - 1]}`;
}

const be = (arcs: number[]) => (arcs.length === 1 ? "is" : "are");

/**
 * One line on where the library stands, from the published finals and the raws
 * on disk: e.g. "Arcs 7–9 are complete. Arc 10 is caught up with the Japanese
 * through Chapter 45."
 */
export function libraryStatus(arcs: ArcSummary[]): string {
  const started = arcs.filter((a) => a.chapterCount > 0);
  const complete = started.filter((a) => a.complete).map((a) => a.arc);
  const caughtUp = started.filter((a) => a.caughtUp && a.ongoing);
  const partial = started.filter((a) => !a.caughtUp);

  const parts: string[] = [];
  if (complete.length) parts.push(`${arcList(complete)} ${be(complete)} complete.`);
  for (const arc of caughtUp) {
    const last = arc.entries.filter((e) => e.kind === "chapter").at(-1);
    parts.push(`Arc ${arc.arc} is caught up with the Japanese${last ? ` through Chapter ${last.number}` : ""}.`);
  }
  for (const arc of partial) {
    const done = arc.entries.filter((e) => e.kind === "chapter").length;
    parts.push(arc.rawCount ? `Arc ${arc.arc} is in progress, ${done} of ${arc.rawCount} chapters.` : `Arc ${arc.arc} is in progress.`);
  }
  return parts.join(" ");
}

/** The arc's chapter count and state, e.g. "Complete in 74 chapters" or "45 chapters, caught up with the Japanese". */
export function arcProgress(arc: ArcSummary, count: string = String(arc.chapterCount)): string {
  const noun = arc.chapterCount === 1 ? "chapter" : "chapters";
  if (arc.complete) return `Complete in ${arc.chapterCount} ${noun}`;
  if (arc.caughtUp) return `${count} ${noun}, caught up with the Japanese`;
  return `${count} ${noun} so far`;
}
