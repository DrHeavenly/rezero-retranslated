/**
 * Artwork registry and attribution.
 *
 * Every piece of imagery on the site is declared here with a credit, so that
 * crediting is structural rather than something a page has to remember to do.
 * `<ArtCredit>` reads from this map; a piece with no entry renders no credit,
 * which is the loud failure we want if someone drops in art unregistered.
 *
 * Third-party art belongs here too: add it with its artist, a link to the
 * source, and its licence, and the credit surfaces automatically wherever the
 * piece is used. Entries with no `license` are original vector work drawn for
 * this edition (see `components/art/`).
 */

export interface ArtCreditInfo {
  /** Who made it. */
  artist: string;
  /** Optional link to the artist or the source page. */
  href?: string;
  /** Licence shorthand, e.g. "CC BY 4.0". Omitted for original site artwork. */
  license?: string;
  /** Short description of what the piece is, for screen readers. */
  alt: string;
}

/** Credit shared by every sigil, seal and ornament drawn for this project. */
const ORIGINAL: Omit<ArtCreditInfo, "alt"> = {
  artist: "Original artwork for this edition",
};

export const ARTWORK: Record<string, ArtCreditInfo> = {
  "emilia-insignia": {
    artist: "Redrawn for this edition from reference",
    alt: "A heater shield bearing a barbed gold starburst around a lit core \u2014 the insignia of Emilia\u2019s camp.",
  },
  "witch-cult": {
    artist: "Redrawn for this edition from reference",
    alt: "A lensed eye with a heavy pupil, barbed at both corners, with a point above and below \u2014 the Witch Cult\u2019s mark.",
  },
  "arc-portrait": {
    artist: "Redrawn for this edition from reference",
    alt: "A portrait device: the Vollachian emperor in a red coat with black lapels, a white frilled cravat, and black hair swept back into a plume.",
  },
  crest: {
    ...ORIGINAL,
    alt: "A heraldic seal: concentric rings around a four-pointed star, set with small orbiting marks.",
  },
  pleiades: {
    ...ORIGINAL,
    alt: "The Pleiades star cluster, its nine named stars drawn at their true positions and scaled by brightness, wrapped in reflection nebulosity.",
  },
  "arc-sigil": {
    ...ORIGINAL,
    alt: "An arc sigil: a ringed seal whose inner figure is unique to this arc.",
  },
  "if-sigil": {
    ...ORIGINAL,
    alt: "An IF-route seal: a broken ring around a device drawn for that route's own premise.",
  },
  ornament: {
    ...ORIGINAL,
    alt: "A decorative scene-break ornament.",
  },
  "arc-banner": {
    ...ORIGINAL,
    alt: "An arc banner: the arc's device standing on a painted field in that arc's two colours.",
  },
};

export function artCredit(key: string): ArtCreditInfo | undefined {
  return ARTWORK[key];
}

/**
 * The one-line credit string, e.g. "Art by Jane Doe (CC BY 4.0)".
 * Kept short on purpose — credits sit in the page furniture, not over the art.
 */
export function creditLine(info: ArtCreditInfo): string {
  const base = info.artist;
  return info.license ? `${base} · ${info.license}` : base;
}
