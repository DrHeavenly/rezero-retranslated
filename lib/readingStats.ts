/**
 * Length figures shown at the top of a reading page.
 *
 * These replace the old scroll-progress bar: the useful thing it conveyed was
 * "how long is this?", and a reader is better served knowing that before they
 * start than watching a bar creep along while they read.
 *
 * Counted at build time from the markdown body, so scene-break rules (`***`)
 * and emphasis markers are stripped first — they are typesetting, not words.
 */

/** Prose reading pace. Deliberately below the 250 wpm used for articles: this is novel prose meant to be read, not skimmed. */
const WORDS_PER_MINUTE = 230;

export function countWords(markdown: string): number {
  const prose = markdown
    .replace(/^\s*\*\*\*\s*$/gm, " ") // scene breaks
    .replace(/^\s*>\s?/gm, " ") // blockquote markers
    .replace(/[*_#]/g, "") // emphasis and heading markers
    .trim();
  if (!prose) return 0;
  return prose.split(/\s+/).length;
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** "4,300 words" */
export function formatWords(words: number): string {
  return `${words.toLocaleString("en-US")} words`;
}

/** "22 min read", or "1 hr 58 min read" once a piece runs past an hour. */
export function formatReadingTime(words: number): string {
  const minutes = readingMinutes(words);
  if (minutes < 60) return `${minutes} min read`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} hr read` : `${hours} hr ${rest} min read`;
}

/** "22 min" — the reading time alone, for contents rows. */
export function formatMinutes(words: number): string {
  return formatReadingTime(words).replace(/ read$/, "");
}

/** "about 6 hours", "about 40 minutes": a rough figure for running prose. */
export function formatAbout(words: number): string {
  const minutes = readingMinutes(words);
  if (minutes < 55) return `about ${minutes} minutes`;
  const hours = Math.round(minutes / 60);
  return hours === 1 ? "about an hour" : `about ${hours} hours`;
}

/**
 * The opening of a chapter as plain text, cut at a word boundary near `max`
 * characters, for meta descriptions and link previews.
 */
export function excerpt(markdown: string, max = 160): string {
  const text = markdown
    .split(/\n\s*\n/)
    .map((block) => block.replace(/<[^>]+>/g, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`#>~]|\\/g, "").replace(/\s+/g, " ").trim())
    // Skip scene breaks and wordless lines such as “————”.
    .filter((block) => /\p{L}/u.test(block))
    .join(" ")
    .replace(/^[—–\s]+/, "");
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > max * 0.6 ? space : max).replace(/[,;:—–\s]+$/, "")}…`;
}
