import { createHash } from "node:crypto";
import fs from "node:fs";

/** SHA-256 of a published file, as recorded in its acceptance receipt. */
export function fileVersion(filePath: string): string {
  return createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}
