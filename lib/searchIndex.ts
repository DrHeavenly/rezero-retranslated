import { getAllChapters } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";

/** A chapter or IF route in title search. Kept small: every visitor's browser fetches the whole list. */
export interface SearchItem {
  href: string;
  /** "Arc 7, Chapter 1", or "IF route" */
  context: string;
  title: string;
  /** An IF route's own title, which finds it though the results show its name */
  alias?: string;
}

export function searchIndex(): SearchItem[] {
  return [
    ...getAllChapters().map((e) => ({ href: `/arc/${e.arcSlug}/${e.slug}`, context: `Arc ${e.arc}, ${e.kindLabel}`, title: e.title })),
    ...getIfStories().map((s) => ({ href: `/if/${s.story}`, context: "IF route", title: s.label, alias: s.heading })),
  ];
}
