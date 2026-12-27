import type { CSSProperties } from "react";
import localFont from "next/font/local";
import Scene from "@/components/Scene";
import { coverCloth, type Volume } from "@/lib/palette";

// Holds only the characters of the names on the covers (tools/build_fonts.mjs).
export const coverFont = localFont({ src: "../app/fonts/shippori-covers.woff2", weight: "600", display: "swap", adjustFontFallback: false });

/**
 * A volume, of an arc (its number) or an IF route (its slug): cloth, the Japanese
 * title set vertically from the top right, over the story's setting
 * (components/Scene.tsx). Decorative: the English title always sits beside it.
 */
export default function Cover({ volume, nameJa = "" }: { volume: Volume; nameJa?: string }) {
  const { ground, low, on } = coverCloth(volume);
  // A name in two parts takes two columns, the second set lower. Every name is one
  // size, so the volumes read as one series.
  const columns = nameJa.split("・");
  return (
    <span className="cover" aria-hidden="true" style={{ "--ground": ground, "--low": low, "--on": on } as CSSProperties}>
      <Scene volume={volume} />
      <span className={`cover-title ${coverFont.className}`} lang="ja">{columns.map((column) => <span key={column}>{column}</span>)}</span>
    </span>
  );
}
