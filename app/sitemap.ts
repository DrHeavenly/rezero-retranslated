import type { MetadataRoute } from "next";
import { getAllChapters, getArcs } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/start", "/updates"].map((pathname) => ({ url: absoluteUrl(pathname) })),
    ...getArcs().filter((arc) => arc.entries.length).map((arc) => ({ url: absoluteUrl(`/arc/${arc.arcSlug}`), lastModified: arc.entries.flatMap((entry) => [entry.revisedAt, entry.publishedAt]).filter((date): date is string => !!date).sort().at(-1) })),
    ...getAllChapters().map((entry) => ({ url: absoluteUrl(`/arc/${entry.arcSlug}/${entry.slug}`), lastModified: entry.revisedAt ?? entry.publishedAt })),
    ...getIfStories().map((story) => ({ url: absoluteUrl(`/if/${story.story}`) })),
  ];
}
