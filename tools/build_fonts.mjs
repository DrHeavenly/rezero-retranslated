#!/usr/bin/env node
/**
 * Cuts the site's fonts down to what it draws, into app/fonts/. The results are
 * committed; run this again only to change a face or a character set, to add an
 * arc to lib/arcs.ts or an IF route to lib/ifStories.ts, or when new raws use a character no earlier raw did:
 *
 *   node tools/build_fonts.mjs
 *
 * Sources are the variable originals from github.com/google/fonts, downloaded to a
 * temporary folder (or read from a folder given as the first argument).
 *
 * Literata's optical size is an axis that more than doubles its files, so it is
 * pinned: one cut for reading sizes and one for large titles.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "app", "fonts");
const SOURCE_DIR = process.argv[2] ?? fs.mkdtempSync(path.join(os.tmpdir(), "rezero-fonts-"));
const ORIGIN = "https://raw.githubusercontent.com/google/fonts/main/ofl";
const SOURCES = {
  "Literata.ttf": "literata/Literata%5Bopsz,wght%5D.ttf",
  "Literata-Italic.ttf": "literata/Literata-Italic%5Bopsz,wght%5D.ttf",
  "SourceSans3.ttf": "sourcesans3/SourceSans3%5Bwght%5D.ttf",
  "SourceSans3-Italic.ttf": "sourcesans3/SourceSans3-Italic%5Bwght%5D.ttf",
  "Shippori500.ttf": "shipporimincho/ShipporiMincho-Medium.ttf",
  "Shippori600.ttf": "shipporimincho/ShipporiMincho-SemiBold.ttf",
};

async function source(name) {
  const file = path.join(SOURCE_DIR, name);
  if (!fs.existsSync(file)) {
    const response = await fetch(`${ORIGIN}/${SOURCES[name]}`);
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
    fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  }
  return fs.readFileSync(file);
}

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join("");
// Basic Latin, Latin-1 and the macron vowels of romanised Japanese, plus the
// punctuation and marks the finals use. Anything else falls back to Georgia.
const LATIN = range(0x20, 0x7e) + range(0xa0, 0xff) + "ĀāĒēĪīŌōŪūŒœ" + range(0x2010, 0x2027) + "‰′″‹›⁄€™−×■▲▼●";
/** Set in small capitals: the speakers’ names beside dialogue (dialogue_speakers/). */
const NAMES = range(0x41, 0x5a) + range(0x61, 0x7a) + " ’?-,.";
const FEATURES = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum"];

/** Every Japanese character in the raws, so new chapters' titles are covered too. */
function japaneseInRaws() {
  const found = new Set(range(0x3041, 0x30ff) + "　、。「」『』（）！？・…―～");
  for (const entry of fs.readdirSync(path.join(ROOT, "raws_jp"), { recursive: true })) {
    if (!entry.endsWith("_jp.md")) continue;
    for (const ch of fs.readFileSync(path.join(ROOT, "raws_jp", entry), "utf8")) if (ch > " ") found.add(ch);
  }
  return [...found].join("");
}

/** Set in the cover weight: the names of the arcs and IF routes, and the marks on empty pages. */
function coverText() {
  return ["arcs.ts", "ifStories.ts"].map((file) => fs.readFileSync(path.join(ROOT, "lib", file), "utf8").replace(/[^\u3000-\u9fff]/g, "")).join("") + "もしも白紙";
}

const JOBS = [
  ["literata-text", "Literata.ttf", LATIN, { variationAxes: { opsz: 19, wght: { min: 400, max: 600 } }, keepFeatures: FEATURES }],
  ["literata-text-italic", "Literata-Italic.ttf", LATIN, { variationAxes: { opsz: 19, wght: 400 }, keepFeatures: FEATURES }],
  ["literata-display", "Literata.ttf", LATIN, { variationAxes: { opsz: 56, wght: 500 }, keepFeatures: FEATURES }],
  ["source-sans", "SourceSans3.ttf", LATIN, { variationAxes: { wght: { min: 400, max: 500 } }, keepFeatures: FEATURES }],
  ["source-sans-italic", "SourceSans3-Italic.ttf", LATIN, { variationAxes: { wght: 400 }, keepFeatures: FEATURES }],
  ["literata-caps", "Literata.ttf", NAMES, { variationAxes: { opsz: 12, wght: 500 }, keepFeatures: ["kern", "smcp"] }],
  ["source-sans-caps", "SourceSans3.ttf", NAMES, { variationAxes: { wght: 500 }, keepFeatures: ["kern", "smcp"] }],
  ["shippori-covers", "Shippori600.ttf", coverText(), { keepFeatures: ["vert"] }],
  // Never sent to a reader: lib/japaneseFont.ts cuts each chapter's title from it at build time.
  ["shippori-source", "Shippori500.ttf", japaneseInRaws(), { keepFeatures: ["vert"] }],
];

for (const [name, from, text, options] of JOBS) {
  const font = await subsetFont(await source(from), text, { targetFormat: "woff2", noHinting: true, ...options });
  fs.writeFileSync(path.join(OUT, `${name}.woff2`), font);
  console.log(`${name.padEnd(22)} ${(font.length / 1024).toFixed(1)} KB`);
}
