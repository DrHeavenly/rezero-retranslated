/**
 * Official web-novel arc names, so an arc reads "Arc 6: The Corridor of
 * Memories" rather than a bare number.
 *
 * These are the arc titles, **not** light-novel volume titles and not WCT's
 * variants — same rule as REZERO_KNOWLEDGE_BASE.md, where the canonical form
 * wins by default. Note in particular that WCT renders Arc 6 as "Hall of
 * Memories" and Arc 4 as "Everlasting Contract"; neither is used here.
 *
 * Only arcs with rendered chapters ever surface, but the map is kept ahead of
 * the pipeline on purpose. An arc with no entry falls back to a plain "Arc N".
 */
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
