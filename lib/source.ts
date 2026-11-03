import { getSourceCatalog, ifEpisode } from "@/lib/sourceCatalog";

export const SOURCE_WORK_URL = "https://ncode.syosetu.com/n2267be/";
export const SOURCE_SITE_LABEL = "小説家になろう";

/** Exact source-index identity; episode offsets are never guessed. */
export function chapterSourceUrl(arc: number, kind: "chapter" | "interlude", number: number, variant = ""): string | undefined {
  const item = getSourceCatalog().find((entry) => entry.arc === arc && entry.kind === kind && entry.number === number && entry.variant === variant.toLowerCase());
  return item ? `${SOURCE_WORK_URL}${item.episode}/` : undefined;
}

export function ifSourceUrl(story: string): string | undefined {
  const episode = ifEpisode(story.toLowerCase());
  return episode ? `${SOURCE_WORK_URL}${episode}/` : undefined;
}
