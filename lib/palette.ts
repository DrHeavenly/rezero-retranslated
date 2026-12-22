/**
 * Accent colours for arcs and IF routes.
 *
 * These are pulled from the work rather than from a colour wheel: the mansion's
 * blue and rose maids, the Sanctuary's crystal, Priestella's water, Vollachia's
 * jungle and imperial crimson. They are held close in saturation on purpose —
 * the point is that Arc 4 and Arc 6 are *distinguishable*, not that the library
 * turns into a rainbow.
 *
 * These values reach the artwork and stop there: covers, sigils, and the panel
 * that leads to the next chapter. The site's own surface stays quiet (see
 * `app/globals.css`), so the colour is on the object you look at, not on the
 * page you read.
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
 * Each arc's cover cloth, the lighter tone it eases into toward the foot (`low`),
 * the ink its title is set in, and the colour of the
 * body in its sky (components/ArcCover.tsx). `on` reads on `ground` as text.
 */
const ARC_GROUNDS: Record<number, { ground: string; low: string; on: string; body: string }> = {
  7: { ground: "#1f3a2c", low: "#35573f", on: "#eef3e4", body: "#dfe7c4" }, // the jungle at night
  8: { ground: "#6b1c22", low: "#8e2f2b", on: "#fbeadc", body: "#c4523a" }, // imperial crimson
  9: { ground: "#1c2750", low: "#36447c", on: "#e8ecff", body: "#ffffff" }, // the sky the nameless star sits in
  10: { ground: "#cb9a43", low: "#dfb868", on: "#33220a", body: "#f6e2ac" }, // lion gold
};

export function arcGround(arc: number): { ground: string; low: string; on: string; body: string } {
  return ARC_GROUNDS[arc] ?? { ground: "#3d355c", low: "#574d7e", on: "#efeaff", body: "#c9bdf0" };
}
