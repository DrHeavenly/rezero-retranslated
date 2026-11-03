import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function load(name) {
  const source = await readFile(new URL(`../lib/${name}.ts`, import.meta.url), "utf8");
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
}
const { scoreItem } = await load("search");
const { getSourceCatalog, expectedChapters, isArcConcluded, ifEpisode } = await load("sourceCatalog");
const { parseProgress, validateProgress, mergeProgress } = await load("progressData");
const item = (slug, title = "Example") => ({ href: `/arc/07/${slug}`, arc: 7, number: Number.parseInt(slug.slice(2)), slug, title, heading: `Chapter ${slug.slice(2)}`, kindLabel: `Chapter ${slug.slice(2)}`, context: "Arc 7" });

test("explicit B variants never select the main chapter", () => {
  for (const query of ["7-54b", "arc 7 ch 54B", "７－５４Ｂ", "7.54b", "7 54B"]) {
    assert.ok(scoreItem(item("ch054b"), query) > 0, query);
    assert.equal(scoreItem(item("ch054"), query), -1, query);
  }
  assert.ok(scoreItem(item("ch054"), "7-54") > scoreItem(item("ch054b"), "7-54"));
});

test("Japanese titles and punctuation variants are searchable", () => {
  assert.ok(scoreItem({ ...item("ch001", "Baptism"), titleJa: "洗礼" }, "洗礼") > 0);
  assert.ok(scoreItem(item("ch005", "It’s Tough Being a Man"), "it's tough") > 0);
  assert.equal(scoreItem(item("ch054b"), "8-54b"), -1);
});

test("source identity preserves Syosetu order, variants and multipart IF routes", () => {
  const arc = expectedChapters(7);
  assert.equal(arc.length, 116);
  assert.equal(new Set(arc.map((entry) => entry.slug)).size, 116);
  assert.equal(arc.find((entry) => entry.slug === "ch001").episode, 498);
  assert.equal(arc.find((entry) => entry.slug === "ch054b").episode, 560);
  const start = arc.findIndex((entry) => entry.slug === "ch060");
  assert.deepEqual(arc.slice(start, start + 8).map((entry) => entry.slug), ["ch060", "ch054b", "ch055b", "ch056b", "ch057b", "ch058b", "ch059b", "ch061"]);
  assert.equal(ifEpisode("mimagau"), 556);
  assert.equal(ifEpisode("mimagau_2"), 616);
  assert.equal(ifEpisode("../../private"), undefined);
  assert.ok(isArcConcluded(7));
  assert.equal(isArcConcluded(Math.max(...getSourceCatalog().map((entry) => entry.arc))), false);
});

const record = (updatedAt, status = "in-progress") => ({ href: "/arc/07/ch001", title: "Baptism", kindLabel: "Chapter 1", context: "Arc 7", revision: "123456789abc", status, offset: 12, percent: 40, paragraph: "p-a123-1", updatedAt });
const history = (entry) => ({ schema: 2, lastHref: entry.href, chapters: { [entry.href]: entry } });

test("malformed progress cannot introduce external URLs or invalid bookmarks", () => {
  assert.deepEqual(parseProgress("not JSON"), { schema: 2, chapters: {} });
  for (const changes of [{ href: "https://example.com" }, { paragraph: "#<script>" }, { offset: Infinity }, { percent: -1 }, { revision: "not-a-version" }]) {
    assert.throws(() => validateProgress(history({ ...record(1), ...changes })));
  }
});

test("import preserves newer reading decisions and an explicit unfinished state", () => {
  const completed = history(record(20, "completed"));
  assert.equal(mergeProgress(completed, history(record(10))).chapters["/arc/07/ch001"].status, "completed");
  assert.equal(mergeProgress(completed, history(record(30))).chapters["/arc/07/ch001"].status, "in-progress");
  assert.equal(validateProgress(completed).chapters["/arc/07/ch001"].percent, 100);
  assert.equal(validateProgress(history({ ...record(1), percent: 100 })).chapters["/arc/07/ch001"].percent, 99);
});
