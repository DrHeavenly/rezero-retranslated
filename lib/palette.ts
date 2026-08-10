/**
 * Accent colours for arcs and IF routes.
 *
 * These are pulled from the work rather than from a colour wheel. The site's
 * own furniture is amethyst and silver — the Witch's sign and Emilia's hair,
 * the two colours the series puts on almost every cover — and each arc then
 * gets a pair drawn from what that arc actually looks like: the mansion's blue
 * and rose maids, the Sanctuary's crystal, Priestella's water, Vollachia's
 * jungle and imperial crimson.
 *
 * They are held close in saturation on purpose. The point is that Arc 4 and
 * Arc 6 are *distinguishable*, not that the library turns into a rainbow, and
 * every value has to survive on both the midnight page and the parchment one.
 *
 * Unknown arcs and routes fall back to the site's amethyst, so nothing has to
 * be registered here before it can be published.
 */

export const DEFAULT_ACCENT = "#a98ada";

export interface ArcPalette {
  primary: string;
  secondary: string;
}

const ARC_PALETTES: Record<number, ArcPalette> = {
  1: { primary: "#c9605a", secondary: "#c8d2de" }, // the first loop's blood, and stolen silver
  2: { primary: "#6f9fc5", secondary: "#d79fae" }, // the mansion's paired blue and rose maids
  3: { primary: "#b8515f", secondary: "#dcae5c" }, // Royal Selection crimson and gold
  4: { primary: "#9182c9", secondary: "#87c4c1" }, // Sanctuary crystal and frozen forest
  5: { primary: "#4a9fb3", secondary: "#d3b164" }, // Priestella's water and engraved stars
  6: { primary: "#6b8ac9", secondary: "#86cfc9" }, // the tower at night, and memory-green light
  7: { primary: "#7c9c6a", secondary: "#d98b4a" }, // Vollachian jungle, and the wolf-fire on its crest
  8: { primary: "#c04a45", secondary: "#e0a94f" }, // imperial crimson and the Vollachian sun
  9: { primary: "#6c86c9", secondary: "#dbe3ef" }, // a nameless star in deep blue
  10: { primary: "#cf9640", secondary: "#a4484b" }, // lion gold and royal scarlet
};

const IF_ACCENTS: Record<string, string> = {
  azamuku: "#c08a6e",
  gluttony: "#a8b58f",
  greed: "#b9a3c4",
  mimagau: "#7fb8ab", // mirror-glass green: the same first days, seen from the other side
  pride: "#c98a8a",
  sasageru: "#8fa8c4",
  sloth: "#82a9c4",
  wrath: "#c4a07a",
};

export function arcAccent(arc: number): string {
  return arcPalette(arc).primary;
}

export function arcPalette(arc: number): ArcPalette {
  return ARC_PALETTES[arc] ?? { primary: DEFAULT_ACCENT, secondary: "#dbe3ef" };
}

export function ifAccent(story: string): string {
  return IF_ACCENTS[story.toLowerCase()] ?? DEFAULT_ACCENT;
}
