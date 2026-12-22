/** Canonical project arc titles and the library sections opened for this edition. */
export const LIBRARY_ARCS = [7, 8, 9, 10] as const;

/**
 * Arcs still being serialized on Syosetu. Translating every raw on disk makes
 * such an arc caught up, not complete. Remove an arc once its last chapter is out.
 */
export const ONGOING_ARCS: ReadonlySet<number> = new Set([10]);

const ARC_NAMES: Record<number, string> = {
  1: "The Tumultuous First Day", // 怒涛の一日目
  2: "The Turbulent Week", // 激動の一週間
  3: "Return to the Royal Capital", // 再来の王都
  4: "The Everlasting Contract", // 永遠の契約
  5: "The Stars That Engrave History", // 歴史を刻む星々
  6: "The Corridor of Memories", // 記憶の回廊
  7: "The Land of Wolves", // 狼の国
  8: "Vincent Vollachia", // ヴィンセント・ヴォラキア
  9: "The Light of the Nameless Star", // 名も無き星の光
  10: "The Land of the Lion King", // 獅子王の国
};

// Drawn on the covers in a font cut to these characters: after a change, run tools/build_fonts.mjs.
const ARC_NAMES_JA: Record<number, string> = {
  1: "怒涛の一日目",
  2: "激動の一週間",
  3: "再来の王都",
  4: "永遠の契約",
  5: "歴史を刻む星々",
  6: "記憶の回廊",
  7: "狼の国",
  8: "ヴィンセント・ヴォラキア",
  9: "名も無き星の光",
  10: "獅子王の国",
};

/** The arc's Japanese title, as it appears on Syosetu. */
export function arcNameJa(arc: number): string | undefined {
  return ARC_NAMES_JA[arc];
}

/** The arc's name on its own, or `undefined` where none is recorded yet. */
export function arcName(arc: number): string | undefined {
  return ARC_NAMES[arc];
}

/** "Arc 6" — for breadcrumbs and back-links, where the full name is too long. */
export function arcShortTitle(arc: number): string {
  return `Arc ${arc}`;
}

/** "Arc 6: The Corridor of Memories", falling back to "Arc 6". */
export function arcFullTitle(arc: number): string {
  const name = arcName(arc);
  return name ? `Arc ${arc}: ${name}` : `Arc ${arc}`;
}
