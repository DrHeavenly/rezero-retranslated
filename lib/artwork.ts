/**
 * Artwork registry and attribution.
 *
 * Every piece of imagery on the site is declared here with a credit, so that
 * crediting is structural rather than something a page has to remember to do.
 * `<ArtCredit>` reads from this map; a piece with no entry renders no credit,
 * which is the loud failure we want if someone drops in art unregistered.
 *
 * The pieces shipped today are all original vector work drawn for this project
 * (see `components/art/`) — no official Re:Zero art, anime stills, or fan art
 * is used anywhere, since none of it is licensed for this site. If licensed art
 * is ever added, add it here with its real artist and licence and the credit
 * surfaces automatically wherever the piece is used.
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
  crest: {
    ...ORIGINAL,
    alt: "A heraldic seal: concentric rings around a four-pointed star, set with small orbiting marks.",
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
