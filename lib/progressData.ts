export interface LastRead {
  href: string;
  title: string;
  kindLabel: string;
  context: string;
  revision?: string;
}

export interface ChapterProgress extends LastRead {
  status: "in-progress" | "completed";
  paragraph?: string;
  offset: number;
  percent: number;
  updatedAt: number;
}

export interface ProgressData {
  schema: 2;
  lastHref?: string;
  chapters: Record<string, ChapterProgress>;
}

export const EMPTY_PROGRESS: ProgressData = { schema: 2, chapters: {} };
export const isChapterHref = (href: string) => /^\/arc\/\d{1,2}\/(?:ch|int)\d+[a-z]?$/.test(href) || /^\/if\/[a-z0-9_]+$/.test(href);

export function validateProgress(value: unknown): ProgressData {
  if (!value || typeof value !== "object") throw new Error("Choose a reading-progress export.");
  const data = value as Partial<ProgressData>;
  if (data.schema !== 2 || !data.chapters || typeof data.chapters !== "object" || Array.isArray(data.chapters)) throw new Error("This is not a reading-progress export.");
  const records = Object.entries(data.chapters);
  if (records.length > 6000) throw new Error("This file contains too many chapters.");
  const chapters: Record<string, ChapterProgress> = {};
  for (const [href, entry] of records) {
    if (!isChapterHref(href) || !entry || entry.href !== href || !["in-progress", "completed"].includes(entry.status) ||
      typeof entry.title !== "string" || entry.title.length > 500 || typeof entry.kindLabel !== "string" || entry.kindLabel.length > 100 ||
      typeof entry.context !== "string" || entry.context.length > 100 || !Number.isFinite(entry.percent) || entry.percent < 0 || entry.percent > 100 ||
      !Number.isFinite(entry.offset) || Math.abs(entry.offset) > 10000 || !Number.isFinite(entry.updatedAt) || entry.updatedAt < 0 ||
      (entry.paragraph !== undefined && !/^p-[a-z0-9]+-\d+$/.test(entry.paragraph)) ||
      (entry.revision !== undefined && !/^[a-f0-9]{12}$/.test(entry.revision))) throw new Error("The progress file contains an invalid chapter.");
    chapters[href] = { href, title: entry.title, kindLabel: entry.kindLabel, context: entry.context, revision: entry.revision,
      status: entry.status, paragraph: entry.paragraph, offset: entry.offset, percent: entry.status === "completed" ? 100 : Math.min(99, entry.percent), updatedAt: entry.updatedAt };
  }
  return { schema: 2, chapters, lastHref: typeof data.lastHref === "string" && chapters[data.lastHref] ? data.lastHref : undefined };
}

export function parseProgress(raw: string | null): ProgressData {
  try { return raw ? validateProgress(JSON.parse(raw)) : EMPTY_PROGRESS; } catch { return EMPTY_PROGRESS; }
}

export function mergeProgress(current: ProgressData, incoming: ProgressData): ProgressData {
  const chapters = { ...current.chapters };
  for (const [href, record] of Object.entries(incoming.chapters)) {
    if (!chapters[href] || record.updatedAt > chapters[href].updatedAt) chapters[href] = record;
  }
  if (Object.keys(chapters).length > 6000) throw new Error("The combined history contains too many chapters.");
  const last = Object.values(chapters).sort((a, b) => b.updatedAt - a.updatedAt)[0];
  return { schema: 2, lastHref: last?.href, chapters };
}
