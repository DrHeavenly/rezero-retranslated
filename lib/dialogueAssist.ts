import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

interface DialogueSpeakerMap {
  final: string;
  sha256: string;
  speakers: string[];
}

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
  throw new Error(`Dialogue Assist does not support final path: ${finalPath}`);
}

export function getDialogueSpeakers(finalPath: string): string[] {
  // Temporary rewrites have no accepted speaker map.
  if (finalPath.startsWith("temp chapters/")) return [];

  const absoluteFinal = finalPath.startsWith("final_chapters/")
    ? path.join(REPO_ROOT, "final_chapters", finalPath.slice("final_chapters/".length))
    : path.join(REPO_ROOT, "final_if_routes", finalPath.slice("final_if_routes/".length));
  const speakerPath = mapPath(finalPath);
  let data: DialogueSpeakerMap;
  try {
    data = JSON.parse(fs.readFileSync(speakerPath, "utf-8")) as DialogueSpeakerMap;
  } catch {
    return [];
  }

  const actualHash = createHash("sha256").update(fs.readFileSync(absoluteFinal)).digest("hex");
  if (data.final !== finalPath || data.sha256 !== actualHash || !Array.isArray(data.speakers) || !data.speakers.every(s => typeof s === "string")) {
    return [];
  }
  return data.speakers;
}
