import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/** Build/content-load predicate. No legacy ledger fallback and no archive discovery. */
const ROOT = process.cwd();
const RAW_ROOT = path.join(ROOT, "raws_jp");
const hash = (file: string) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");

function canonicalFinal(sourcePath: string): string | undefined {
  if (typeof sourcePath !== "string" || !/^raws_jp\/(arc_\d+\/(?:extras\/)?[a-z0-9_]+|if\/if_[a-z0-9_]+)_jp\.md$/.test(sourcePath)) return undefined;
  const source = "raws_jp/" + path.relative(RAW_ROOT, fs.realpathSync(path.join(RAW_ROOT, sourcePath.slice(8)))).split(path.sep).join("/");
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
      /^[a-f0-9]{64}$/.test(receipt.source_sha256) && receipt.source_sha256 === hash(path.join(RAW_ROOT, receipt.source_path.slice(8))) && receipt.output_sha256 === hash(resolved) &&
      receipt.evidence.review_scope === "complete-source-review" && receipt.evidence.checks === "passed" &&
      typeof receipt.evidence.writer.agent === "string" && receipt.evidence.writer.agent.length > 0 &&
      typeof receipt.evidence.reviewer.agent === "string" && receipt.evidence.reviewer.agent.length > 0 &&
      receipt.evidence.writer.agent !== receipt.evidence.reviewer.agent;
  } catch {
    return false;
  }
}
