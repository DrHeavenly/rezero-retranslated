/**
 * The colours of the volumes. They are pulled from the work rather than from a
 * colour wheel, and they stay on the covers, the folding screen and the panel that leads
 * to the next chapter; the site's own surface stays quiet (app/globals.css).
 */

/** What a cover belongs to: an arc's number, or an IF route's slug. */
export type Volume = number | string;

interface Cloth { ground: string; low: string; on: string; body: string }

/**
 * Each volume's cloth, the lighter tone it eases into toward the foot (`low`),
 * the ink its title is set in, and the colour of the
 * body in its sky (components/Cover.tsx). `on` reads on `ground` as text.
 */
const CLOTHS: Record<Volume, Cloth> = {
  7: { ground: "#1f3a2c", low: "#35573f", on: "#eef3e4", body: "#dfe7c4" }, // the jungle at night
  8: { ground: "#6b1c22", low: "#8e2f2b", on: "#fbeadc", body: "#c4523a" }, // imperial crimson
  9: { ground: "#1c2750", low: "#36447c", on: "#e8ecff", body: "#ffffff" }, // the sky the nameless star sits in
  10: { ground: "#cb9a43", low: "#dfb868", on: "#33220a", body: "#f6e2ac" }, // lion gold
  mimagau: { ground: "#1d4a4d", low: "#4b8583", on: "#e6f4ef", body: "#d3ebe0" }, // mirror-glass green
  pride: { ground: "#43243f", low: "#77405c", on: "#fbe8ee", body: "#f7e6e4" }, // the slums by moonlight
  wrath: { ground: "#2a2023", low: "#6a4436", on: "#f6e6d8", body: "#e39a63" }, // ember on dark water
  sloth: { ground: "#7db4d3", low: "#d3e6e6", on: "#12303f", body: "#fffbe9" }, // a clear blue sky
  greed: { ground: "#a5c7ae", low: "#e3ecd0", on: "#1c3627", body: "#fffdf0" }, // the hill the tea is served on
  gluttony: { ground: "#6f6a45", low: "#b0a272", on: "#f8f3dc", body: "#f0e3b0" }, // dust over the tower
  azamuku: { ground: "#8a4527", low: "#cb8453", on: "#fdeedd", body: "#fbdcb4" }, // copper, for the Empire
  sasageru: { ground: "#9db3c8", low: "#dfe8ee", on: "#14283b", body: "#ffffff" }, // glacier ice
};

export function coverCloth(volume: Volume): Cloth {
  return CLOTHS[volume] ?? { ground: "#3d355c", low: "#574d7e", on: "#efeaff", body: "#c9bdf0" };
}
