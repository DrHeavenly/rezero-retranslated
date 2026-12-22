import type { CSSProperties } from "react";
import localFont from "next/font/local";
import ArcScene from "@/components/ArcScene";
import { arcGround } from "@/lib/palette";

// Holds only the characters of the arcs' names (tools/build_fonts.mjs).
export const coverFont = localFont({ src: "../app/fonts/shippori-covers.woff2", weight: "600", display: "swap", adjustFontFallback: false });

/**
 * An arc's volume: deep cloth, the Japanese title set vertically from the top
 * right, over the arc's setting (components/ArcScene.tsx). Decorative: the arc's
 * English title always sits beside it.
 */
export default function ArcCover({ arc, nameJa = "" }: { arc: number; nameJa?: string }) {
  const { ground, low, on } = arcGround(arc);
  // A name in two parts takes two columns, the second set lower. Every name is one
  // size, so the volumes read as one series.
  const columns = nameJa.split("・");
  return (
    <span className="cover" aria-hidden="true" style={{ "--ground": ground, "--low": low, "--on": on } as CSSProperties}>
      <ArcScene arc={arc} />
      <span className={`cover-title ${coverFont.className}`} lang="ja">{columns.map((column) => <span key={column}>{column}</span>)}</span>
    </span>
  );
}
