#!/usr/bin/env node
/**
 * Writes data/sources.json from the Japanese raws in raws_jp/, so the site can build without them.
 * For each raw it records only its Syosetu episode number, its Japanese title and its SHA-256,
 * plus the number of main chapters in each arc. No other source text is copied.
 *
 *   node tools/build_sources_index.mjs          rewrite the index
 *   node tools/build_sources_index.mjs --check  fail if the index is out of date (skipped without raws)
 *
 * Run it after fetching raws, before publishing finals that use them.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const RAWS = path.join(ROOT, "raws_jp");
const OUT = path.join(ROOT, "data", "sources.json");
const check = process.argv.includes("--check");

if (!fs.existsSync(path.join(RAWS, "READING_ORDER.md"))) {
  if (check) process.exit(0);
  console.error("raws_jp/READING_ORDER.md is missing. Fetch the raws first (see README.md).");
  process.exit(1);
}

const episodes = new Map(
  [...fs.readFileSync(path.join(RAWS, "READING_ORDER.md"), "utf8").matchAll(/^\| (\d+) \|[^|]+\| `([^`]+)` \|/gm)]
    .map(([, episode, file]) => [`raws_jp/${file}`, Number(episode)]),
);

const sources = {};
for (const file of fs.readdirSync(RAWS, { recursive: true, encoding: "utf8" }).sort()) {
  if (!file.endsWith("_jp.md")) continue;
  const rel = `raws_jp/${file.split(path.sep).join("/")}`;
  const bytes = fs.readFileSync(path.join(RAWS, file));
  const titleJa = bytes.toString("utf8").trimStart().split("\n", 1)[0].match(/『(.+)』/)?.[1];
  sources[rel] = {
    ...(episodes.has(rel) ? { episode: episodes.get(rel) } : {}),
    ...(titleJa ? { titleJa } : {}),
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
}

const chapterCounts = {};
for (const dir of fs.readdirSync(RAWS).sort()) {
  const m = dir.match(/^arc_(\d+)$/);
  if (m) chapterCounts[Number(m[1])] = fs.readdirSync(path.join(RAWS, dir)).filter((name) => /^arc\d+_ch\d+[a-z]?_jp\.md$/i.test(name)).length;
}

const text = JSON.stringify({ schema: 1, chapterCounts, sources }, null, 1) + "\n";
if (check) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, "utf8") !== text) {
    console.error("data/sources.json is out of date with raws_jp/. Run: node tools/build_sources_index.mjs");
    process.exit(1);
  }
  process.exit(0);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, text);
console.log(`data/sources.json: ${Object.keys(sources).length} raws`);
