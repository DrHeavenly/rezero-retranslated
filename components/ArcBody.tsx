import type { ReactNode } from "react";
import { arcGround } from "@/lib/palette";

/* The one body in each arc's sky, drawn on the cover's 200 × 300 board. */

/* The lion's sun: 28 short rays around a half-risen disc. */
const RAYS = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  const at = (r: number) => `${(58 + Math.cos(a) * r).toFixed(1)} ${(296 + Math.sin(a) * r).toFixed(1)}`;
  return `M${at(64)}L${at(i % 2 ? 75 : 82)}`;
}).join("");

// Grouped with <g>, not fragments, which the share-image renderer cannot draw.
const BODIES: Record<number, ReactNode> = {
  // A crescent over the jungle.
  7: <path d="M104 164a62 62 0 1 0 34 84a52 52 0 1 1-34-84Z" />,
  // The Empire's sun, going down.
  8: <circle cx="62" cy="262" r="92" />,
  // One star, with nothing near it to name it by.
  9: <g><circle cx="66" cy="214" r="34" opacity=".1" /><circle cx="66" cy="214" r="4.5" /></g>,
  // A mane of light.
  10: <g><circle cx="58" cy="296" r="52" /><path d={RAYS} stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></g>,
};

/** The arc's body on its own. `crop` is a viewBox; `width` is only for lib/og.tsx, which has no stylesheet. */
export default function ArcBody({ arc, crop = "0 0 200 300", width }: { arc: number; crop?: string; width?: number }) {
  return (
    <svg viewBox={crop} width={width} height={width && width * 1.5} fill="currentColor" aria-hidden="true" style={{ color: arcGround(arc).body }}>
      <g className="cover-body">{BODIES[arc] ?? <circle cx="70" cy="220" r="44" fill="none" stroke="currentColor" strokeWidth="3" />}</g>
    </svg>
  );
}
