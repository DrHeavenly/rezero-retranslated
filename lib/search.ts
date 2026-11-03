import type { SearchItem } from "@/lib/chapters";

export function normalizeSearch(value: string): string {
  return value.normalize("NFKC").toLowerCase().replace(/[’'“”「」『』]/g, "").replace(/[‐‑–—]/g, "-").trim();
}

export function scoreItem(item: SearchItem, query: string): number {
  const q = normalizeSearch(query);
  if (!q) return -1;
  const pair = q.match(/^(?:arc\s*)?(\d+)\s*(?:[-./:]|\s*(?:chapter|ch)\s*|\s+)(\d+)\s*([a-z])?$/);
  if (pair) {
    if (item.arc !== Number(pair[1]) || item.number !== Number(pair[2])) return -1;
    const variant = item.slug?.match(/\d([a-z])$/i)?.[1].toLowerCase() || "";
    if (pair[3]) return variant === pair[3] ? 120 : -1;
    return variant ? 100 : 110;
  }
  const values = [item.kindLabel, item.context, item.title, item.titleJa || "", item.heading, item.arc ? `arc ${item.arc}` : ""].map(normalizeSearch);
  if (values.includes(q)) return 90;
  const hits = values.map((value) => value.indexOf(q)).filter((index) => index >= 0);
  return hits.length ? 50 - Math.min(...hits) / 100 : -1;
}
