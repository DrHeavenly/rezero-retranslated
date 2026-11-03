import type { ChapterEntry } from "@/lib/chapters";
import ChapterBrowser from "@/components/ChapterBrowser";

export default function ChapterToc({ entries }: { entries: ChapterEntry[] }) {
  // Keep chapter prose and filesystem metadata out of the client-side catalog.
  const items = entries.map(({ arcSlug, slug, kind, number, kindLabel, title, titleJa, wordCount }) => ({ arcSlug, slug, kind, number, kindLabel, title, titleJa, wordCount }));
  return <ChapterBrowser items={items} />;
}
