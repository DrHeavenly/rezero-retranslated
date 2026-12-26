"use client";

/**
 * Full-text search over chapter prose, through the Pagefind index that
 * `npm run build` writes to public/pagefind after `next build`. The index is
 * fetched in small chunks on first use, so it costs nothing until a reader
 * searches. In `next dev` there is no index and this returns no results.
 */

export interface TextHit {
  href: string;
  title: string;
  context: string;
  /** Pagefind's excerpt: escaped text with the matched words in <mark>. */
  excerpt: string;
}

interface PagefindAnchor { id: string; location: number }
interface PagefindData {
  url: string;
  excerpt: string;
  meta: Record<string, string>;
  locations: number[];
  anchors: PagefindAnchor[];
}
interface Pagefind {
  options(options: Record<string, unknown>): Promise<void>;
  search(query: string): Promise<{ results: { data(): Promise<PagefindData> }[] } | null>;
}

let pagefind: Promise<Pagefind | null> | null = null;

function load(): Promise<Pagefind | null> {
  const url = "/pagefind/pagefind.js";
  pagefind ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url)
    .then(async (module: Pagefind) => {
      await module.options({ excerptLength: 24 });
      return module;
    })
    .catch(() => null);
  return pagefind;
}

/** Loads the engine ahead of the first query. */
export function warmTextSearch() {
  void load();
}

/** Up to `limit` chapters whose text matches, each linked to its best-matching paragraph. */
export async function searchText(query: string, limit = 8): Promise<TextHit[]> {
  const engine = await load();
  const search = await engine?.search(query);
  if (!search) return [];
  const pages = await Promise.all(search.results.slice(0, limit).map((result) => result.data()));
  // A page can match by its title alone, which the palette already lists.
  return pages.filter((page) => page.excerpt.includes("<mark>")).map((page) => {
    // Link to the paragraph holding the most matched words, which is usually
    // the passage the excerpt shows; ties go to the earliest.
    const paragraphs = page.anchors.filter((a) => /^p-\d+$/.test(a.id)).sort((a, b) => a.location - b.location);
    const counts = new Map<PagefindAnchor, number>();
    for (const location of page.locations) {
      const holder = paragraphs.findLast((a) => a.location <= location);
      if (holder) counts.set(holder, (counts.get(holder) ?? 0) + 1);
    }
    let anchor: PagefindAnchor | undefined;
    for (const [candidate, count] of counts) {
      const best = anchor ? counts.get(anchor)! : 0;
      if (count > best || (count === best && anchor && candidate.location < anchor.location)) anchor = candidate;
    }
    const path = page.url.replace(/\.html$/, "").replace(/\/index$/, "/");
    return {
      href: `${path}${anchor ? `#${anchor.id}` : ""}`,
      title: page.meta.title ?? path,
      context: page.meta.context ?? "",
      excerpt: page.excerpt,
    };
  });
}
