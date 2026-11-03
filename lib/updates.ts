import { getAllChapters } from "@/lib/chapters";

export interface ReleaseEvent {
  id: string;
  arc: number;
  date: string;
  type: "published" | "revised";
  chapters: { href: string; label: string }[];
}

export function getUpdates(): ReleaseEvent[] {
  const groups = new Map<string, ReleaseEvent>();
  for (const chapter of getAllChapters()) {
    for (const type of ["published", "revised"] as const) {
      const timestamp = type === "published" ? chapter.publishedAt : chapter.revisedAt;
      if (!timestamp) continue;
      const date = timestamp.slice(0, 10);
      const id = `${date}-${chapter.arc}-${type}`;
      if (!groups.has(id)) groups.set(id, { id, arc: chapter.arc, date, type, chapters: [] });
      groups.get(id)!.chapters.push({ href: `/arc/${chapter.arcSlug}/${chapter.slug}`, label: chapter.kindLabel });
    }
  }
  return [...groups.values()].sort((a, b) => b.date.localeCompare(a.date) || b.type.localeCompare(a.type));
}

export function updateTitle(event: ReleaseEvent): string {
  return `Arc ${event.arc} · ${event.chapters.length} ${event.chapters.length === 1 ? "chapter" : "chapters"} ${event.type === "published" ? "published" : "revised"}`;
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
