/**
 * Accent colours for arcs and IF routes.
 *
 * These are pulled from the work rather than from a colour wheel: the mansion's
 * blue and rose maids, the Sanctuary's crystal, Priestella's water, Vollachia's
 * jungle and imperial crimson. They are held close in saturation on purpose —
 * the point is that Arc 4 and Arc 6 are *distinguishable*, not that the library
 * turns into a rainbow.
 *
 * These values reach the artwork and stop there: `ArcSigil`, `IfSigil`, and the
 * banner a sigil sits on. Nothing structural reads them. The site's own surface
 * is achromatic (see the palette note in `app/globals.css`), which is what lets
 * ten arc colours exist without the chrome changing hue as you move between
 * them — the colour is on the object you look at, not on the page you read.
 *
 * Every value is graded for the slate ground rather than the near-black one it
 * used to sit on: lifted in lightness, chroma left where it was, so the sigils
 * still separate from the plate behind them without fluorescing.
 *
 * Unknown arcs and routes fall back to amethyst — the Witch's sign, and the
 * colour the series puts on most of its covers — so nothing has to be
 * registered here before it can be published.
 */

export const DEFAULT_ACCENT = "#b6a6d8";

export interface ArcPalette {
  primary: string;
  secondary: string;
}

const ARC_PALETTES: Record<number, ArcPalette> = {
  1: { primary: "#d4837c", secondary: "#ccd5e0" }, // the first loop's blood, and stolen silver
  2: { primary: "#8cb3d3", secondary: "#ddadb9" }, // the mansion's paired blue and rose maids
  3: { primary: "#cc7c86", secondary: "#e0bb7d" }, // Royal Selection crimson and gold
  4: { primary: "#a79ad4", secondary: "#9ccfcc" }, // Sanctuary crystal and frozen forest
  5: { primary: "#74b5c5", secondary: "#dcc084" }, // Priestella's water and engraved stars
  6: { primary: "#8aa3d4", secondary: "#9bd6d1" }, // the tower at night, and memory-green light
  7: { primary: "#9ab189", secondary: "#e0a273" }, // Vollachian jungle, and the wolf-fire on its crest
  8: { primary: "#d17b76", secondary: "#e5b976" }, // imperial crimson and the Vollachian sun
  9: { primary: "#8aa0d4", secondary: "#dfe6f0" }, // a nameless star in deep blue
  10: { primary: "#dcae6e", secondary: "#bf7a7c" }, // lion gold and royal scarlet
};

const IF_ACCENTS: Record<string, string> = {
  azamuku: "#cfa48d",
  gluttony: "#bcc6a8",
  greed: "#c9b8d1",
  mimagau: "#99c8bd", // mirror-glass green: the same first days, seen from the other side
  pride: "#d5a5a5",
  sasageru: "#a6bad0",
  sloth: "#9dbdd2",
  wrath: "#d1b396",
};

export function arcAccent(arc: number): string {
  return arcPalette(arc).primary;
}

export function arcPalette(arc: number): ArcPalette {
  return ARC_PALETTES[arc] ?? { primary: DEFAULT_ACCENT, secondary: "#dfe6f0" };
}

export function ifAccent(story: string): string {
  return IF_ACCENTS[story.toLowerCase()] ?? DEFAULT_ACCENT;
}

/**
 * The deep ground each arc's title page is set on. Dark enough that the arc's
 * own pale colour reads on it as text, in either theme.
 */
const ARC_GROUNDS: Record<number, { ground: string; on: string }> = {
  7: { ground: "#1d3326", on: "#d3e6d7" }, // the jungle at night
  8: { ground: "#3b1618", on: "#f2d9c4" }, // imperial crimson
  9: { ground: "#121b3a", on: "#d8e1ff" }, // the sky the nameless star sits in
  10: { ground: "#33250f", on: "#f3e0b8" }, // lion gold, darkened to bronze
};

export function arcGround(arc: number): { ground: string; on: string } {
  return ARC_GROUNDS[arc] ?? { ground: "#24203a", on: "#e4ddff" };
}
