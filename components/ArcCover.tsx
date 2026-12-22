import type { CSSProperties } from "react";
import localFont from "next/font/local";
import ArcBody from "@/components/ArcBody";
import { arcGround } from "@/lib/palette";

// Holds only the characters of the arcs' names (tools/build_fonts.mjs).
export const coverFont = localFont({ src: "../app/fonts/shippori-covers.woff2", weight: "600", display: "swap", adjustFontFallback: false });

/**
 * An arc's volume: deep cloth, the Japanese title set vertically from the top
 * right, and one body in the sky (components/ArcBody.tsx). Decorative: the arc's
 * English title always sits beside it.
 */
export default function ArcCover({ arc, nameJa = "" }: { arc: number; nameJa?: string }) {
  const { ground, on } = arcGround(arc);
  // A name in two parts takes two columns, the second set lower.
  const columns = nameJa.split("・");
  const longest = Math.max(1, ...columns.map((column, i) => column.length + i));
  return (
    <span className="cover" aria-hidden="true" style={{ "--ground": ground, "--on": on, "--tate": `${Math.min(24, 100 / longest).toFixed(1)}cqw` } as CSSProperties}>
      <ArcBody arc={arc} />
      <span className={`cover-title ${coverFont.className}`} lang="ja">{columns.map((column) => <span key={column}>{column}</span>)}</span>
    </span>
  );
}
