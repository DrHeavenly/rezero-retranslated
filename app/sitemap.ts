import type { MetadataRoute } from "next";
import { getAllChapters, getArcs } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";
import { SITE_ORIGIN } from "@/lib/site";

/** Every published page, generated at build time from the same data as the routes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const ifStories = getIfStories();
  const paths = [
    "/",
    "/about",
    "/about/translation",
    ...getArcs().map((arc) => `/arc/${arc.arcSlug}`),
    ...getAllChapters().map((e) => `/arc/${e.arcSlug}/${e.slug}`),
    ...(ifStories.length ? ["/if", ...ifStories.map((s) => `/if/${s.story}`)] : []),
  ];
  return paths.map((path) => ({ url: `${SITE_ORIGIN}${path}` }));
}
