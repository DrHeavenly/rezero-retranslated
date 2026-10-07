import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/**
 * Build-time publication gate. A final is publishable only when its current content hash
 * matches the latest row for that path in reviews/ledger.tsv.
 */

const REPO_ROOT = process.cwd();
const LEDGER_PATH = path.join(REPO_ROOT, "reviews", "ledger.tsv");

let cachedHashes: Map<string, string> | null = null;

function repoPath(filePath: string): string {
  return path.relative(REPO_ROOT, filePath).split(path.sep).join("/");
}

function loadHashes(): Map<string, string> {
  if (cachedHashes) return cachedHashes;

  const hashes = new Map<string, string>();
  let ledger = "";
  try {
    ledger = fs.readFileSync(LEDGER_PATH, "utf-8");
  } catch {
    cachedHashes = hashes;
    return hashes;
  }

  for (const line of ledger.split(/\r?\n/)) {
    if (!line || line.startsWith("#")) continue;
    const [finalPath, hash] = line.split("\t");
    if (finalPath && hash) hashes.set(finalPath, hash);
  }

  cachedHashes = hashes;
  return hashes;
}

export function isGatedFinal(filePath: string): boolean {
  const expected = loadHashes().get(repoPath(filePath));
  if (!expected) return false;
  const actual = createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 16);
  return actual === expected;
}
