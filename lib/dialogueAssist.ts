import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/**
 * Dialogue Attribution speaker maps (dialogue_speakers/), written by
 * tools/dialogue_speaker_map.py. Each label is pinned to the text of its own
 * dialogue paragraph rather than to the whole final, so an edit to one
 * paragraph drops only that paragraph's label.
 */
interface DialogueSpeakerMap {
  schema: 2;
  final: string;
  /** Paragraph key (see `paragraphKey`) → speaker label, in document order. Null: narration that opens with a quoted word. */
  labels: Record<string, string | null>;
}

export type SpeakerLabels = Record<string, string>;

const REPO_ROOT = process.cwd();

function mapPath(finalPath: string): string {
  const parsed = path.parse(finalPath);
  const parts = finalPath.split(/[\\/]/);
  if (parts[0] === "final_chapters" && parts[1]) {
    return path.join(REPO_ROOT, "dialogue_speakers", parts[1], `${parsed.name}.json`);
  }
  if (parts[0] === "final_if_routes") {
    return path.join(REPO_ROOT, "dialogue_speakers", "if", `${parsed.name}.json`);
  }
  throw new Error(`Dialogue Attribution does not support final path: ${finalPath}`);
}

/**
 * A dialogue paragraph's identity: the first 16 hex digits of the SHA-256 of its
 * Markdown with blockquote and list markers removed and whitespace collapsed.
 * Must match `paragraph_key` in tools/dialogue_speaker_map.py; the vectors in
 * `test_dialogue_attribution_paragraph_key` (tools/test_instruments.py) hold for both:
 * "> “Hi,”   said\n> Subaru." → 7243c171d682b26c, "- “Hello.”" → b3bc106680420269.
 */
export function paragraphKey(source: string): string {
  const normalized = source
    .split("\n")
    .map((line) => line.replace(/^\s*(?:>\s?)*/, "").replace(/^[-*+]\s+/, ""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  return createHash("sha256").update(normalized, "utf8").digest("hex").slice(0, 16);
}

/** The chapter's speaker labels, or an empty object where it has no valid map. */
export function getDialogueSpeakers(finalPath: string): SpeakerLabels {
  let data: DialogueSpeakerMap;
  try {
    data = JSON.parse(fs.readFileSync(mapPath(finalPath), "utf-8")) as DialogueSpeakerMap;
  } catch {
    return {};
  }
  if (data.schema !== 2 || data.final !== finalPath || !data.labels || typeof data.labels !== "object") return {};
  const labels: SpeakerLabels = {};
  for (const [key, speaker] of Object.entries(data.labels)) {
    if (/^[0-9a-f]{16}(?:~\d+)?$/.test(key) && typeof speaker === "string" && speaker.trim()) labels[key] = speaker.trim();
  }
  return labels;
}
