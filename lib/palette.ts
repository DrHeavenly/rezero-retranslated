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

export interface ArcPalette {
  primary: string;
  secondary: string;
}

const ARC_PALETTES: Record<number, ArcPalette> = {
  1: { primary: "#d77868", secondary: "#c9d5df" }, // blood and the stolen silver insignia
  2: { primary: "#6f9fc5", secondary: "#d9a0ad" }, // the mansion's paired blue and rose maids
  3: { primary: "#bf5968", secondary: "#e3bd67" }, // Royal Selection crimson and gold
  4: { primary: "#9b8dcc", secondary: "#91c9c5" }, // Sanctuary crystal and frozen forest
  5: { primary: "#55a9b8", secondary: "#d8b86c" }, // Priestella water and engraved stars
  6: { primary: "#6f8fca", secondary: "#8dd4cd" }, // night tower and memory-green light
  7: { primary: "#7fa06e", secondary: "#d18755" }, // Vollachian jungle and wolf-fire
  8: { primary: "#c6534d", secondary: "#e0a94f" }, // imperial red and the Vollachian sun
  9: { primary: "#718dcc", secondary: "#d8e2ef" }, // a nameless star in deep blue
  10: { primary: "#d19a45", secondary: "#a94d4f" }, // lion gold and royal scarlet
};

const IF_ACCENTS: Record<string, string> = {
  azamuku: "#c08a6e",
  gluttony: "#a8b58f",
  greed: "#b9a3c4",
  mimagau: "#86bbae", // mirror-glass green: the same first days, seen from the other side
  pride: "#c98a8a",
  sasageru: "#8fa8c4",
  sloth: "#82a9c4",
  wrath: "#c4a07a",
};

export function arcAccent(arc: number): string {
  return arcPalette(arc).primary;
}

export function arcPalette(arc: number): ArcPalette {
  return ARC_PALETTES[arc] ?? { primary: DEFAULT_ACCENT, secondary: "#e7d7c0" };
}

export function ifAccent(story: string): string {
  return IF_ACCENTS[story.toLowerCase()] ?? DEFAULT_ACCENT;
}
