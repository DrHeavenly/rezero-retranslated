import { getAllChapters } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";
import { chapterHtml, escapeHtml } from "@/lib/prose";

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

/** Each page's text for full-text search (tools/build_search.mjs), without speaker labels. */
export function searchPages(): { url: string; content: string }[] {
  const page = (url: string, title: string, context: string, body: string) => ({
    url,
    content: `<html lang="en"><body><h1 data-pagefind-meta="title" data-pagefind-ignore>${escapeHtml(title)}</h1><p data-pagefind-meta="context" data-pagefind-ignore>${escapeHtml(context)}</p>${chapterHtml(body, {})}</body></html>`,
  });
  return [
    ...getAllChapters().map((e) => page(`/arc/${e.arcSlug}/${e.slug}`, e.title, `Arc ${e.arc}, ${e.kindLabel}`, e.body)),
    ...getIfStories().map((s) => page(`/if/${s.story}`, s.title, `IF route, ${s.label}`, s.body)),
  ];
}
