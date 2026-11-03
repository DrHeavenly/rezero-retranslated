import fs from "node:fs";
import path from "node:path";
import exceptions from "@/docs/publication-exceptions.json";
import history from "@/data/publication-history.json";

function validDate(value: unknown): string | undefined {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value) && Number.isFinite(Date.parse(value)) ? value : undefined;
}

/** Called only for content that has already passed the publication gate. */
export function publicationDates(filePath: string): { publishedAt?: string; revisedAt?: string } {
  const relative = path.relative(process.cwd(), path.resolve(filePath)).split(path.sep).join("/");
  const exception = exceptions.entries.find((entry) => entry.final_path === relative);
  let accepted: string | undefined;
  try {
    accepted = validDate(JSON.parse(fs.readFileSync(`${filePath}.acceptance.json`, "utf8")).accepted_utc);
  } catch { /* Approved older chapters have no acceptance receipt. */ }
  const baseline = exception && relative.match(/arc07_ch(\d+)([a-z]?)_final/);
  const publishedAt = baseline ? Number(baseline[1]) <= 47 && !baseline[2] ? history.arc7First47 : history.arc7Remainder : accepted;
  const repaired = exception && "last_repair" in exception ? validDate(exception.last_repair?.applied_utc) : undefined;
  const revisions = [accepted, repaired].filter((date): date is string => !!date && !!publishedAt && date > publishedAt).sort();
  return { publishedAt, revisedAt: revisions.at(-1) };
}
