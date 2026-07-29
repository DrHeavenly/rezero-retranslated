/**
 * Accent colours for arcs and IF routes.
 *
 * One muted accent per section, used for its sigil and its rules. They are held
 * close together in saturation on purpose: the point is that Arc 4 and Arc 6
 * are *distinguishable*, not that the site turns into a colour wheel. Every
 * value is a hue that survives on the near-black page background.
 *
 * Unknown arcs and routes fall back to the site's own parchment gold, so
 * nothing has to be registered here before it can be published.
 */

export const DEFAULT_ACCENT = "#d4af82";

const ARC_ACCENTS: Record<number, string> = {
  1: "#c98a7a", // first day — dried blood
  2: "#b9927f", // the week
  3: "#c2857e", // royal capital
  4: "#9aa8c4", // the contract — winter blue
  5: "#c9b07a", // the stars
  6: "#8fb0a6", // corridor of memories — cold green
  7: "#a9a2bd", // land of wolves
  8: "#b58fa0",
  9: "#8fa6bd",
  10: "#bda98f",
};

const IF_ACCENTS: Record<string, string> = {
  azamuku: "#c08a6e",
  gluttony: "#a8b58f",
  greed: "#b9a3c4",
  pride: "#c98a8a",
  sasageru: "#8fa8c4",
  wrath: "#c4a07a",
};

export function arcAccent(arc: number): string {
  return ARC_ACCENTS[arc] ?? DEFAULT_ACCENT;
}

export function ifAccent(story: string): string {
  return IF_ACCENTS[story.toLowerCase()] ?? DEFAULT_ACCENT;
}
