#!/usr/bin/env node
/**
 * Writes the full-text search index to public/pagefind/, straight from the published
 * finals. It runs before `next build`, which on Vercel copies public/ as it finishes.
 */
import fs from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import * as pagefind from "pagefind";

// Node reads the site's TypeScript as it is, apart from its "@/" paths.
const root = new URL("../", import.meta.url);
registerHooks({
  resolve: (name, context, next) => (name.startsWith("@/")
    ? { ...next(new URL(`${name.slice(2)}.ts`, root).href, context), format: "module-typescript" }
    : next(name, context)),
});
process.chdir(fileURLToPath(root));
const { searchPages } = await import("@/lib/searchIndex");

function check({ errors, ...result }) {
  if (errors?.length) throw new Error(errors.join("\n"));
  return result;
}

const { index } = check(await pagefind.createIndex());
const pages = searchPages();
await Promise.all(pages.map(async (page) => check(await index.addHTMLFile(page))));
fs.rmSync("public/pagefind", { recursive: true, force: true });
check(await index.writeFiles({ outputPath: "public/pagefind" }));
await pagefind.close();
console.log(`Search index: ${pages.length} pages`);
