/**
 * Links this project's pages back to the Japanese web novel they were
 * translated from: 小説家になろう (Syosetu), ncode `n2267be`.
 *
 * The chapter→episode mapping is the same baked map `scrape_syosetu_raws.py`
 * uses.
 * **episode numbers are not chapter numbers.** Five リゼロＥＸ side stories are
 * interleaved into the same numbering inside Arc 6's range, so the offset
 * shifts four times across the arc and must never be computed as
 * `chapter + constant`. Arc 6 runs from ep 403 (ch 1) to ep 497 (ch 90); drop
 * the five EX episodes in that range and exactly 90 chapters remain.
 *
 * Keep this in sync with the scraper if the map there ever changes.
 */

const NCODE = "n2267be";

/** The work's index page on Syosetu. */
export const SOURCE_WORK_URL = `https://ncode.syosetu.com/${NCODE}/`;

/** Shown wherever we name the host site. */
export const SOURCE_SITE_LABEL = "小説家になろう";

const ARC6_FIRST_EP = 403;
const ARC6_LAST_EP = 497;
const ARC6_EX_EPS = new Set([427, 434, 443, 473, 486]);

/**
 * The IF routes: リゼロＥＸ 『ゼロカラ◯◯イセカイセイカツ』 episodes, and one Arc 3
 * fragment, by their numbers in the Syosetu contents (checked 2026-12-26).
 */
const IF_EPISODES: Record<string, number> = {
  greed: 427, // カサネル
  pride: 434, // アヤマツ
  wrath: 443, // オボレル
  gluttony: 473, // ツギハグ
  sloth: 163, // 第三章断章 『ナツキ・レム』
  mimagau: 556, // ミマガウ
  mimagau_2: 616, // ミマガウ Ⅱ
  azamuku: 719, // アザムク
  sasageru: 771, // ササゲル
};

function episodeUrl(episode: number): string {
  return `https://ncode.syosetu.com/${NCODE}/${episode}/`;
}

/** Arc 6's episode numbers in chapter order: index 0 is ch 1. */
function arc6Episodes(): number[] {
  const eps: number[] = [];
  for (let ep = ARC6_FIRST_EP; ep <= ARC6_LAST_EP; ep += 1) {
    if (!ARC6_EX_EPS.has(ep)) eps.push(ep);
  }
  return eps;
}

/**
 * Deep link to the raw episode a chapter was translated from, or `undefined`
 * when there is no verified mapping — only Arc 6 is mapped, and interludes are
 * not part of that numbering. Callers fall back to {@link SOURCE_WORK_URL}
 * rather than guessing an episode.
 */
export function chapterSourceUrl(
  arc: number,
  kind: "chapter" | "interlude",
  chapterNumber: number,
): string | undefined {
  if (arc !== 6 || kind !== "chapter") return undefined;
  const ep = arc6Episodes()[chapterNumber - 1];
  return ep === undefined ? undefined : episodeUrl(ep);
}

/** Deep link to the episode an IF route was translated from. */
export function ifSourceUrl(story: string): string | undefined {
  const ep = IF_EPISODES[story.toLowerCase()];
  return ep === undefined ? undefined : episodeUrl(ep);
}
