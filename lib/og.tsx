import fs from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";
import Scene from "@/components/Scene";
import { coverCloth, type Volume } from "@/lib/palette";

/** Shared by the share images (`opengraph-image.tsx` files in `app/`) and the EPUB covers. */

export const OG_SIZE = { width: 1200, height: 630 };

/** The site's own fonts, at one weight each and unpacked, which is all Satori can read. */
async function font(name: string, file: string, weight: 400 | 600, variationAxes?: { wght: number }) {
  const source = fs.readFileSync(path.join(process.cwd(), "app/fonts", file));
  const data = await subsetFont(source, "", { keepAllGlyphs: true, targetFormat: "sfnt", variationAxes });
  return { name, data, weight, style: "normal" as const };
}

let fonts: Promise<Awaited<ReturnType<typeof font>>[]> | undefined;

/** Literata for the English, and the covers' cut of Shippori Mincho, which holds only the names on them. */
export function ogFonts() {
  return fonts ??= Promise.all([
    font("Literata", "literata-text.woff2", 400, { wght: 400 }),
    font("Literata", "literata-text.woff2", 600, { wght: 600 }),
    font("Shippori Mincho", "shippori-covers.woff2", 600),
  ]);
}

const TURNED = new Set(["ー", "〜", "～", "…", "―", "─", "「", "」", "『", "』", "（", "）", "(", ")"]);

/** A volume at `width`, matching components/Cover.tsx. Satori has no vertical text, so characters are stacked. */
export function OgCover({ volume, nameJa, width, square }: { volume: Volume; nameJa: string; width: number; square?: boolean }) {
  const { ground, low, on } = coverCloth(volume);
  const columns = nameJa.split("・");
  const size = 0.125 * width;
  return (
    <div style={{ display: "flex", position: "relative", width, height: width * 1.5, background: `linear-gradient(${ground} 35%, ${low})`, borderRadius: square ? 0 : 4, overflow: "hidden" }}>
      <div style={{ display: "flex", position: "absolute", left: 0, top: 0 }}><Scene volume={volume} width={width} /></div>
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
