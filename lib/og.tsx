/**
 * Shared pieces for the Open Graph images (`app/opengraph-image.tsx` and `app/arc/[arc]/opengraph-image.tsx`) and the EPUB covers: the
 * fonts, fetched from Google Fonts at build time and subset to the text drawn,
 * and an arc's cover redrawn for Satori (flexbox only).
 */

import ArcScene from "@/components/ArcScene";
import { arcGround } from "@/lib/palette";

export const OG_SIZE = { width: 1200, height: 630 };

type Font = { name: string; data: ArrayBuffer; weight: 400 | 500 | 600; style: "normal" };

async function googleFont(family: string, weight: 400 | 500 | 600, text: string): Promise<Font | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    return { name: family, data: await (await fetch(src)).arrayBuffer(), weight, style: "normal" };
  } catch {
    // Offline builds still produce an image, in Satori's fallback face.
    return null;
  }
}

/** Literata for the English, Shippori Mincho for the Japanese, each subset to `latin` and `ja`. */
export async function ogFonts(latin: string, ja: string): Promise<Font[]> {
  const fonts = await Promise.all([
    googleFont("Literata", 400, latin),
    googleFont("Literata", 600, latin),
    ja ? googleFont("Shippori Mincho", 600, ja) : null,
  ]);
  return fonts.filter((f): f is Font => f !== null);
}

const TURNED = new Set(["ー", "〜", "～", "…", "―", "─", "「", "」", "『", "』", "（", "）", "(", ")"]);

/** An arc's volume at `width`, matching components/ArcCover.tsx. Satori has no vertical text, so characters are stacked. */
export function OgCover({ arc, nameJa, width, square }: { arc: number; nameJa: string; width: number; square?: boolean }) {
  const { ground, low, on } = arcGround(arc);
  const columns = nameJa.split("・");
  const size = 0.125 * width;
  return (
    <div style={{ display: "flex", position: "relative", width, height: width * 1.5, background: `linear-gradient(${ground} 35%, ${low})`, borderRadius: square ? 0 : 4, overflow: "hidden" }}>
      <div style={{ display: "flex", position: "absolute", left: 0, top: 0 }}><ArcScene arc={arc} width={width} /></div>
      <div style={{ display: "flex", flexDirection: "row-reverse", position: "absolute", top: width * 0.11, right: width * 0.13 }}>
        {columns.map((column, c) => (
          <div key={column} style={{ display: "flex", flexDirection: "column", marginTop: c * size }}>
            {Array.from(column).map((ch, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: size * 1.22, height: size * 1.05, fontFamily: "Shippori Mincho", fontWeight: 600, fontSize: size, lineHeight: 1, color: on, ...(TURNED.has(ch) ? { transform: "rotate(90deg)" } : {}) }}>{ch}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
