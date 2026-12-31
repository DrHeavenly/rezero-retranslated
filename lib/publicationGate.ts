import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/** Receipt validation. No legacy ledger fallback and no archive discovery. */
const ROOT = process.cwd();
const RAW_ROOT = path.join(ROOT, "raws_jp");
const hash = (file: string) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");

/**
 * The raw's SHA-256. Where the raws are on disk it is computed from the file; a build without
 * them (they are not in git) uses data/sources.json, written from them by tools/build_sources_index.mjs.
 */
let indexed: Record<string, { sha256?: string }> | undefined;
function sourceHash(sourcePath: string): string | undefined {
  const file = path.join(RAW_ROOT, sourcePath.slice(8));
  if (fs.existsSync(file)) return hash(file);
  indexed ??= JSON.parse(fs.readFileSync(path.join(ROOT, "data", "sources.json"), "utf8")).sources;
  return indexed?.[sourcePath]?.sha256;
}

function canonicalFinal(sourcePath: string): string | undefined {
  if (typeof sourcePath !== "string" || !/^raws_jp\/(arc_\d+\/(?:extras\/)?[a-z0-9_]+|if\/if_[a-z0-9_]+)_jp\.md$/.test(sourcePath)) return undefined;
  const file = path.join(RAW_ROOT, sourcePath.slice(8));
  const source = fs.existsSync(file) ? "raws_jp/" + path.relative(RAW_ROOT, fs.realpathSync(file)).split(path.sep).join("/") : sourcePath;
  let m = source.match(/^raws_jp\/arc_(\d+)\/arc(\d+)_ch(\d+[a-z]?)_jp\.md$/);
  if (m && Number(m[1]) === Number(m[2])) return `final_chapters/arc_${Number(m[1])}/arc${String(Number(m[2])).padStart(2, "0")}_ch${m[3]}_final.md`;
  m = source.match(/^raws_jp\/arc_(\d+)\/extras\/arc(\d+)_ext(\d+)_[a-z0-9_]+_jp\.md$/);
  if (m && Number(m[1]) === Number(m[2])) return `final_chapters/arc_${Number(m[1])}/arc${String(Number(m[2])).padStart(2, "0")}_int${m[3]}_final.md`;
  m = source.match(/^raws_jp\/if\/if_([a-z0-9_]+)_jp\.md$/);
  if (m) return `final_if_routes/if_${m[1]}_final.md`;
}

export function isGatedFinal(filePath: string): boolean {
  try {
    const resolved = fs.realpathSync(filePath);
    const relative = path.relative(ROOT, resolved).split(path.sep).join("/");
    const receipt = JSON.parse(fs.readFileSync(`${resolved}.acceptance.json`, "utf8"));
    const policy = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/translation/acceptance-policy.json"), "utf8"));
    return receipt.schema === 1 && receipt.kind === "production" && policy.accepted.includes(receipt.policy) &&
      receipt.revoked === false && receipt.final_path === relative && canonicalFinal(receipt.source_path) === relative &&
      /^[a-f0-9]{64}$/.test(receipt.source_sha256) && receipt.source_sha256 === sourceHash(receipt.source_path) && receipt.output_sha256 === hash(resolved) &&
      receipt.evidence.review_scope === "complete-source-review" && receipt.evidence.checks === "passed" &&
      typeof receipt.evidence.writer.agent === "string" && receipt.evidence.writer.agent.length > 0 &&
      typeof receipt.evidence.reviewer.agent === "string" && receipt.evidence.reviewer.agent.length > 0 &&
      receipt.evidence.writer.agent !== receipt.evidence.reviewer.agent;
  } catch {
    return false;
  }
}

/** Site-only exceptions approved for exact committed bytes; these are not acceptance receipts. */
export function publicationSourcePath(filePath: string): string | undefined {
  if (isGatedFinal(filePath)) {
    return JSON.parse(fs.readFileSync(`${filePath}.acceptance.json`, "utf8")).source_path;
  }
  try {
    const resolved = fs.realpathSync(filePath);
    // An existing receipt, including a revoked or stale one, still controls publication.
    if (fs.existsSync(`${resolved}.acceptance.json`)) return undefined;
    const relative = path.relative(ROOT, resolved).split(path.sep).join("/");
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/publication-exceptions.json"), "utf8"));
    if (manifest.schema !== 1) return undefined;
    const entry = manifest.entries.find((item: { final_path: string }) => item.final_path === relative);
    if (!entry || canonicalFinal(entry.source_path) !== relative ||
      !/^[a-f0-9]{64}$/.test(entry.source_sha256) || !/^[a-f0-9]{64}$/.test(entry.output_sha256) ||
      entry.source_sha256 !== sourceHash(entry.source_path) ||
      entry.output_sha256 !== hash(resolved)) return undefined;
    return entry.source_path;
  } catch {
    return undefined;
  }
}

export function isPublishedFinal(filePath: string): boolean {
  return publicationSourcePath(filePath) !== undefined;
}
