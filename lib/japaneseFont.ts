import fs from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";

/**
 * A chapter's Japanese title needs about ten characters of a font that weighs
 * megabytes, so each page carries its own two-kilobyte cut of Shippori Mincho,
 * made here at build time from app/fonts/shippori-source.woff2.
 */
let source: Promise<Buffer> | null = null;

/** The font for exactly these characters, as a data URI. */
export async function japaneseFont(text: string): Promise<string> {
  // Unpack the source once; every cut after that takes a few milliseconds.
  source ??= subsetFont(fs.readFileSync(path.join(process.cwd(), "app/fonts/shippori-source.woff2")), "", { keepAllGlyphs: true, targetFormat: "sfnt" });
  const font = await subsetFont(await source, [...new Set(text)].join(""), { targetFormat: "woff2", keepFeatures: ["vert"] });
  return `data:font/woff2;base64,${font.toString("base64")}`;
}
