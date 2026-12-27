import type { ReactNode } from "react";
import { coverCloth, type Volume } from "@/lib/palette";

/*
 * Each volume's setting, seen from far off, after the landscape prints of Hasui and
 * Yoshida: one light in the sky, and land that pales into mist with distance. All
 * of it stays within the cover's own colour. Drawn on the cover's 200 × 300 board.
 */

const n = (v: number) => String(Math.round(v * 10) / 10);

/** Smooth noise from -1 to 1, the same on every build. */
function noise(seed: number) {
  const at = (i: number) => {
    const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
    return (v - Math.floor(v)) * 2 - 1;
  };
  return (x: number) => {
    const i = Math.floor(x);
    const t = x - i;
    return at(i) + (at(i + 1) - at(i)) * t * t * (3 - 2 * t);
  };
}

/** The outline of some land from `left` to the board's right edge: its height at each step, closed below the board. */
function land(left: number, step: number, height: (x: number) => number): string {
  let last = Math.round(height(left) * 10) / 10;
  let d = `M${left} 304V${last}`;
  const across = Math.round(step * 10) / 10;
  for (let x = left + across; x < 206 + across; x += across) {
    const next = Math.round(height(x) * 10) / 10;
    d += `l${across} ${n(next - last)}`;
    last = next;
  }
  return `${d}V304Z`;
}

/** Mountains: broad noise with finer, sharper noise on its slopes. */
function range(left: number, y: number, rise: number, width: number, seed: number) {
  const broad = noise(seed);
  const fine = noise(seed + 50);
  return land(left, 3.5, (x) => y - rise * (0.5 + 0.5 * broad(x / width)) - rise * 0.16 * fine(x / 7));
}

/** Jungle: a slope whose edge is broken by crowns about `crown` wide, no two alike. */
function forest(left: number, y: number, rise: number, width: number, crown: number, seed: number) {
  const slope = noise(seed);
  const spread = noise(seed + 50);
  const leaf = noise(seed + 90);
  return land(left, Math.max(1.6, crown / 7), (x) => {
    // Two rows of crowns, out of step; the taller shows at each point.
    const row = (size: number, shift: number) => {
      const at = (x + shift + size * 0.5 * spread(x / (size * 2.3))) / size;
      const across = (at - Math.floor(at)) * 2 - 1;
      return Math.sqrt(1 - across * across) * size * (0.34 + 0.2 * spread(Math.floor(at) * 3.7 + shift));
    };
    return y - rise * (0.5 + 0.5 * slope(x / width)) - Math.max(row(crown, 0), row(crown * 0.62, 5)) - crown * 0.07 * leaf(x / 1.7);
  });
}

/** Dunes: long swells that climb slowly to a sharp crest and fall away behind it. */
function dunes(left: number, y: number, rise: number, width: number, shift: number) {
  return land(left, 4, (x) => {
    const t = (((x + shift) / width) % 1 + 1) % 1;
    return y - rise * (t < 0.7 ? (t / 0.7) ** 1.7 : (1 - (t - 0.7) / 0.3) ** 1.8);
  });
}

/** Spires on the skyline, [x, height, half width], standing on y. */
const spires = (y: number, list: [number, number, number][]) =>
  list.map(([x, h, w]) => `M${n(x - w)} ${y}V${n(y - h * 0.62)}L${x} ${n(y - h)}L${n(x + w)} ${n(y - h * 0.62)}V${y}Z`).join("");

/** One course of roofs along a street, no two houses alike, their walls closed below y. `tiled` sweeps the eaves up, as in Kararagi. */
function roofs(left: number, y: number, size: number, seed: number, tiled = false) {
  const vary = noise(seed);
  let d = `M${left} 304V${n(tiled ? y - size * 0.14 : y)}H206V304Z`;
  for (let x = left, i = 0; x < 206; i++) {
    const w = size * (1.25 + 0.45 * vary(i * 3.1));
    const eaves = y - size * (0.22 + 0.2 * vary(i * 5.3 + 40));
    const at = (t: number) => n(x + w * t);
    if (tiled) {
      const ridge = eaves - size * 0.36;
      const sweep = n(eaves - size * 0.07);
      d += `M${at(0.08)} ${y + 1}V${n(eaves)}L${at(-0.04)} ${n(eaves - 1.2)}Q${at(0.16)} ${sweep} ${at(0.24)} ${n(ridge)}H${at(0.76)}Q${at(0.84)} ${sweep} ${at(1.04)} ${n(eaves - 1.2)}L${at(0.92)} ${n(eaves)}V${y + 1}Z`;
    } else {
      // Slates and lean-tos: the ridge is seldom in the middle, and some houses keep a chimney.
      const ridge = eaves - size * (0.34 + 0.1 * vary(i * 7.7 + 80));
      const peak = 0.5 + 0.22 * vary(i * 2.3 + 7);
      d += `M${at(0)} ${y + 1}V${n(eaves)}L${at(peak)} ${n(ridge)}L${at(1)} ${n(eaves)}V${y + 1}Z`;
      if (i % 3 === 1) d += `M${at(0.72)} ${n(eaves)}V${n(ridge - size * 0.1)}H${at(0.82)}V${n(eaves)}Z`;
    }
    x += w;
  }
  return d;
}

/** Ice: straight faces broken off at sharp points. */
function ice(left: number, y: number, rise: number, step: number, seed: number) {
  const face = noise(seed);
  return land(left, step, (x) => {
    const i = Math.round((x - left) / step);
    return y - rise * (0.5 + 0.5 * face(i)) * (i % 2 ? 1 : 0.45);
  });
}

/** Still water from y down. */
const water = (left: number, y: number) => `M${left} 304V${y}H206V304Z`;

/** The capital's castle on its hill, as far off as Arc 10 sees it, its foot at y. */
const CASTLE: [number, number, number][] = [[44, 16, 3], [51, 25, 2.4], [58, 34, 3], [65, 42, 2.4], [73, 62, 4], [81, 45, 2.6], [88, 34, 3], [95, 24, 2.4], [102, 16, 3]];
const castle = (y: number) => `${spires(y - 14, CASTLE)}M30 ${y}L38 ${y - 18}H54L58 ${y - 26}H90L94 ${y - 18}H108L116 ${y}Z`;

/** The same castle at the water's edge, on a low shore. */
const lakeside = (y: number) => `${spires(y - 4, CASTLE)}M-10 ${y}Q20 ${y - 6} 40 ${y - 7}H54L56 ${y - 14}H90L92 ${y - 7}H106Q126 ${y - 6} 156 ${y}Z`;

/** Light on water: short strokes under it, wider and further apart as they come near. */
const glints = (x: number, y: number, count: number, width: number, seed: number) => {
  const drift = noise(seed);
  return Array.from({ length: count }, (_, i) => {
    const w = width * (1 - i / (count * 1.25)) * (0.75 + 0.25 * drift(i * 3.3));
    return `M${n(x - w / 2 + 3 * drift(i * 5.9 + 9))} ${n(y + 4 * i + 0.22 * i * i)}h${n(w)}`;
  }).join("");
};

/** A sun sewn up from four unlike pieces, meeting off its centre: each outline and how bright it is. */
const PIECES = [[12, 88, 0.95], [88, 176, 0.72], [176, 258, 1], [258, 372, 0.82]].map(([from, to, bright]): [string, number] => {
  const turn = (a: number, d: number) => [Math.cos((a * Math.PI) / 180) * d, Math.sin((a * Math.PI) / 180) * d];
  const [ox, oy] = turn((from + to) / 2, 1.1);
  const point = (a: number) => { const [px, py] = turn(a, 26); return `${n(66 + ox + px)} ${n(150 + oy + py)}`; };
  return [`M${n(57 + ox)} ${n(158 + oy)}L${point(from)}A26 26 0 0 1 ${point(to)}Z`, bright];
});

interface Scene {
  /** The light: where it is, how far its glow reaches, and the light itself. */
  glow: [x: number, y: number, radius: number, strength: number];
  body: ReactNode;
  /** The land, far to near: each outline, its colour, and the mist it fades into at its foot. */
  layers: (left: number) => [outline: string, color: string, mist: string, from: number][];
  /** Drawn over the land: what water gives back of the sky. */
  over?: ReactNode;
  /** Where the light moves for the wide cut. */
  settle: string;
}

const STARS = Array.from({ length: 34 }, (_, i) => {
  const at = noise(3);
  return `M${n(100 + 98 * at(i * 7.3))} ${n(100 + 96 * at(i * 11.7 + 400))}h0`;
}).join("");

const SCENES: Record<Volume, Scene> = {
  // The jungle under a crescent.
  7: {
    glow: [62, 118, 70, 0.2],
    body: <path d="M55.5 98.5A20 20 0 1 0 80.2 126.5A17.5 17.5 0 1 1 55.5 98.5Z" />,
    layers: (left) => [
      [range(left, 214, 34, 46, 4), "#3f6650", "#4c7660", 180],
      [forest(left, 238, 26, 60, 11, 12), "#2c5140", "#3a6350", 208],
      [forest(left, 268, 28, 70, 19, 21), "#1c3b2d", "#28493a", 236],
      [forest(left, 302, 22, 52, 32, 33), "#10261c", "#142c21", 268],
    ],
    settle: "0 58",
  },
  // Sunset over the Empire, its capital far off beside the sun.
  8: {
    glow: [70, 192, 110, 0.5],
    body: <circle cx="70" cy="192" r="35" />,
    layers: (left) => [
      [range(left, 222, 26, 34, 8), "#8f3330", "#a5463a", 196],
      [spires(250, [[108, 23, 1.5], [112, 31, 1.7], [116, 27, 1.5], [121, 45, 2.2], [126, 34, 1.8], [130, 25, 1.5], [135, 30, 1.6], [140, 22, 1.5]]) + range(left, 240, 9, 40, 15), "#5e1a20", "#7d2c2b", 214],
      [range(left, 268, 16, 50, 27), "#431017", "#571a1e", 250],
      [range(left, 292, 12, 38, 31), "#2b0a10", "#2b0a10", 280],
    ],
    settle: "0 4",
  },
  // One bright star over the watchtower, far out in the sand.
  9: {
    glow: [70, 112, 40, 0.34],
    body: <g><path d={STARS} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity=".32" /><circle cx="70" cy="112" r="2.6" /></g>,
    layers: (left) => [
      [dunes(left, 226, 13, 118, 30), "#46558f", "#5463a0", 212],
      // The panorama has less sky, so there the tower stands lower to keep the star above it.
      left < -100
        ? ["M67 272L68.2 196H67.2V192H72.8V196H71.8L73 272Z", "#93a0d6", "#5463a0", 196]
        : ["M67 246L68.2 170H67.2V166H72.8V170H71.8L73 246Z", "#93a0d6", "#5463a0", 176],
      [dunes(left, 246, 16, 150, 84), "#34427a", "#435189", 224],
      [dunes(left, 270, 22, 190, 20), "#222d5a", "#2f3b6e", 246],
      [dunes(left, 298, 20, 230, 150), "#131a3a", "#18204a", 276],
    ],
    settle: "0 54",
  },
  // Morning over the royal capital.
  10: {
    glow: [74, 176, 110, 0.75],
    body: <circle cx="74" cy="176" r="30" />,
    layers: (left) => [
      [range(left, 226, 26, 42, 41), "#d2a250", "#e2bb70", 200],
      [castle(246) + range(left, 238, 10, 36, 44), "#b98434", "#d3a251", 196],
      [forest(left, 268, 16, 58, 13, 47), "#946324", "#ac7833", 246],
      [forest(left, 300, 16, 60, 24, 52), "#5f3c14", "#6d471a", 272],
    ],
    settle: "0 18",
  },

  // The IF routes. Each takes its light from what the route does to the story.

  // Mistaking: the capital again, upside down in the water.
  mimagau: {
    glow: [70, 128, 76, 0.42],
    body: <circle cx="70" cy="128" r="17" />,
    layers: (left) => [
      [range(left, 204, 20, 44, 41), "#3b7577", "#548d8a", 184],
      [lakeside(206), "#235356", "#2d6163", 150],
      [water(left, 206), "#4a8481", "#205053", 206],
    ],
    over: (
      <g>
        <path d={lakeside(206)} transform="matrix(1 0 0 -.94 0 399.6)" fill="#2c6163" opacity=".7" />
        <circle cx="70" cy="279" r="16" opacity=".55" />
        <path d="M-10 206H156M20 217h34M88 224h40M36 236h22M96 243h34M12 254h40M84 262h26" stroke="#a9d3c8" strokeWidth=".9" opacity=".4" />
      </g>
    ),
    settle: "0 48",
  },
  // Erring: the same moon over the same roofs, eighty-eight times.
  pride: {
    glow: [64, 134, 84, 0.4],
    body: <circle cx="64" cy="134" r="29" />,
    layers: (left) => [
      [castle(236) + range(left, 234, 10, 40, 44), "#6d3f61", "#8a5068", 180],
      [roofs(left, 256, 17, 11), "#4d2744", "#6a3854", 236],
      [roofs(left - 8, 276, 26, 23), "#33182f", "#48233d", 256],
      [roofs(left - 14, 306, 42, 37), "#1c0c1b", "#251023", 276],
    ],
    settle: "0 48",
  },
  // Drowning: the light half under, and no land.
  wrath: {
    glow: [70, 196, 100, 0.5],
    body: <circle cx="70" cy="196" r="32" />,
    layers: (left) => [
      [water(left, 204), "#6e3f30", "#2f1e20", 204],
      [range(left, 242, 5, 60, 61), "#38221f", "#241718", 238],
      [range(left, 270, 7, 90, 67), "#20151a", "#140d10", 266],
    ],
    over: <path d={glints(70, 209, 9, 62, 5)} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".62" />,
    settle: "0 0",
  },
  // Natsuki Rem: a street of tiled roofs at noon.
  sloth: {
    glow: [62, 104, 88, 0.85],
    body: <circle cx="62" cy="104" r="17" />,
    layers: (left) => [
      [range(left, 218, 28, 48, 71), "#a3c8d4", "#cfe3e2", 194],
      [roofs(left, 244, 17, 73, true), "#6f9fb6", "#a5c6cf", 224],
      [roofs(left - 10, 268, 27, 79, true), "#457890", "#6d9bad", 246],
      [roofs(left - 6, 304, 44, 87, true), "#235066", "#34647a", 268],
    ],
    settle: "0 62",
  },
  // Repeating: the witch's table on its hill, and a sun that has come round before.
  greed: {
    glow: [66, 132, 92, 0.8],
    body: (
      <g>
        <circle cx="66" cy="132" r="15" />
        <path d="M43 132a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M34 132a32 32 0 1 0 64 0a32 32 0 1 0 -64 0M25 132a41 41 0 1 0 82 0a41 41 0 1 0 -82 0" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".6" />
      </g>
    ),
    layers: (left) => [
      [land(left, 5, (x) => 236 + 3 * Math.sin(x / 31)), "#a9cba0", "#c6ddb2", 226],
      ["M75.3 256V219Q66 219.5 58 224Q61 211 76 209.5Q91 211 94 224Q86 219.5 76.7 219V256ZM64 239.5H88V241H77V254H75V241H64ZM58.5 236H60.3V243.5H65V254H63.6V245H60V254H58.5ZM91.7 236H93.5V254H92V245H88.4V254H87V243.5H91.7Z", "#345d45", "#345d45", 210],
      [land(left, 4, (x) => 266 - 16 * Math.exp(-(((x - 76) / 62) ** 2)) + 2 * Math.sin(x / 47)), "#6fa277", "#8fbb8b", 250],
      [land(left, 4, (x) => 288 + 5 * Math.sin(x / 40 + 2)), "#3f7552", "#4f8660", 280],
    ],
    settle: "0 36",
  },
  // Patching together: the tower in the sand, and a sun made of pieces.
  gluttony: {
    glow: [66, 150, 88, 0.42],
    body: <g>{PIECES.map(([outline, bright]) => <path key={outline} d={outline} opacity={bright} />)}</g>,
    layers: (left) => [
      [dunes(left, 230, 14, 118, 30), "#8d8257", "#a8996a", 214],
      ["M107 272L108.5 236H113.8L114.5 272ZM109.6 234L110.3 214H115.2L115.9 234ZM107.7 212L108.6 190H112.9L113.4 212ZM108.4 188V183H115.6V188Z", "#4f4a2c", "#7d7349", 200],
      [dunes(left, 250, 16, 150, 84), "#746b43", "#8f8357", 230],
      [dunes(left, 272, 22, 190, 20), "#524b2c", "#6a6139", 250],
      [dunes(left, 298, 20, 230, 150), "#312c18", "#3d371f", 278],
    ],
    settle: "28 30",
  },
  // Deceiving: the Crystal Palace under a light that shows one side.
  azamuku: {
    glow: [68, 136, 90, 0.4],
    body: <g><path d="M68 109A27 27 0 0 0 68 163Z" /><circle cx="68" cy="136" r="26.5" fill="none" stroke="currentColor" strokeWidth="1" opacity=".8" /></g>,
    layers: (left) => [
      [range(left, 226, 24, 40, 83), "#a85c36", "#c27b4d", 200],
      [spires(252, [[46, 22, 3.6], [54, 36, 4.2], [63, 50, 4.6], [73, 76, 6], [84, 56, 4.8], [93, 40, 4.2], [101, 26, 3.6]]) + range(left, 248, 8, 36, 89), "#6f3219", "#95502e", 190],
      [roofs(left, 272, 15, 91), "#4b1f10", "#66311b", 252],
      [range(left, 296, 12, 38, 97), "#2a1009", "#33150b", 282],
    ],
    settle: "0 42",
  },
  // Offering: the black sphere over the frozen glacier.
  sasageru: {
    glow: [66, 142, 96, 0.95],
    body: <circle cx="66" cy="142" r="25" fill="#131d2b" />,
    layers: (left) => [
      [ice(left, 232, 44, 11, 101), "#b9cbd9", "#dce7ee", 196],
      [ice(left, 256, 38, 15, 107), "#8da8bf", "#b9cddc", 220],
      [ice(left, 280, 36, 21, 113), "#587891", "#84a2b9", 246],
      [ice(left, 306, 32, 28, 127), "#2b475f", "#3d5c76", 276],
    ],
    settle: "0 48",
  },
};

const PLAIN: Scene = { glow: [70, 180, 80, 0.3], body: <circle cx="70" cy="180" r="26" />, layers: () => [], settle: "0 0" };

/*
 * The IF routes on the homepage, as a folding screen: eight panels, one unbroken
 * line of mountains, and a different sky over each. The panels share a 100 × 220
 * board, so every light hangs at one height and is one size.
 */
export const PANEL = { width: 100, height: 220 };
const LIGHT = { x: 40, y: 124, r: 18 };

/** Each sky's land, far to near, from its cover, and the radius of the light drawn there, rings counted in part. */
const PANELS: Record<string, { land: [string, string, string]; r: number }> = {
  mimagau: { land: ["#3f7a7b", "#2b6163", "#153b3e"], r: 17 },
  pride: { land: ["#6d3f61", "#4d2744", "#24101f"], r: 29 },
  wrath: { land: ["#6e3f30", "#42271f", "#1c1215"], r: 32 },
  sloth: { land: ["#9cc4d3", "#5b8fa8", "#285a72"], r: 17 },
  greed: { land: ["#a3c79c", "#6fa277", "#3a6c4c"], r: 23 },
  gluttony: { land: ["#8f8459", "#62592f", "#353019"], r: 26 },
  azamuku: { land: ["#a2572f", "#6b2f17", "#30130a"], r: 27 },
  sasageru: { land: ["#b3c6d6", "#7591aa", "#34526b"], r: 25 },
};

/** `place` is the panel's position from the left, which says where along the mountains it stands. */
export function ScreenPanel({ volume, place }: { volume: string; place: number }) {
  const { glow: [x, y, , strength], body } = SCENES[volume] ?? PLAIN;
  const { land: colors, r } = PANELS[volume] ?? { land: ["#6d6394", "#4d4570", "#2b2645"], r: 26 };
  const { body: light } = coverCloth(volume);
  const left = place * PANEL.width;
  const scale = LIGHT.r / r;
  const step = PANEL.width / 30;
  // Every panel samples the same three ridges at the same steps, so they meet at the folds.
  const ridges = [[176, 30, 58, 14], [194, 24, 44, 22], [212, 20, 36, 31]].map(([base, rise, width, seed]) => {
    const broad = noise(seed);
    const fine = noise(seed + 50);
    const points = Array.from({ length: 31 }, (_, i) => {
      const at = left + i * step;
      return `${n(i * step)} ${n(base - rise * (0.5 + 0.5 * broad(at / width)) - rise * 0.14 * fine(at / 8))}`;
    });
    return { d: `M0 224L${points.join("L")}L100 224Z`, top: base - rise };
  });
  return (
    <svg viewBox={`0 0 ${PANEL.width} ${PANEL.height}`} fill="currentColor" aria-hidden="true" style={{ color: light }}>
      <defs>
        <radialGradient id={`panel-${volume}`}>
          <stop offset="0" stopColor="currentColor" stopOpacity={strength} />
          <stop offset=".4" stopColor="currentColor" stopOpacity={strength * 0.34} />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        {ridges.map(({ top }, i) => (
          <linearGradient key={i} id={`panel-${volume}-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={top + 40}>
            <stop offset="0" stopColor={colors[i]} />
            <stop offset="1" stopColor={colors[Math.max(0, i - 1)]} />
          </linearGradient>
        ))}
      </defs>
      <g className="scene-light">
        <circle cx={LIGHT.x} cy={LIGHT.y} r="56" fill={`url(#panel-${volume})`} />
        <g transform={`translate(${LIGHT.x} ${LIGHT.y}) scale(${Math.round(scale * 1000) / 1000}) translate(${-x} ${-y})`}>{body}</g>
      </g>
      {ridges.map(({ d }, i) => <path key={i} d={d} fill={`url(#panel-${volume}-${i})`} />)}
    </svg>
  );
}

/** `wide` cuts the scene as a panorama with its light toward the right; `width` is for lib/og.tsx, which has no stylesheet. */
export default function Scene({ volume, wide = false, width }: { volume: Volume; wide?: boolean; width?: number }) {
  const { glow: [x, y, radius, strength], body, layers, over, settle } = SCENES[volume] ?? PLAIN;
  const id = `scene-${volume}${wide ? "w" : ""}`;
  const land = layers(wide ? -404 : -4);
  // Plain elements only, no fragments or components: the share-image renderer cannot draw those in an <svg>.
  return (
    <svg viewBox={wide ? "-370 140 520 148" : "0 0 200 300"} preserveAspectRatio="xMaxYMax slice" width={width} height={width && width * 1.5} fill="currentColor" aria-hidden="true" style={{ color: coverCloth(volume).body }}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="currentColor" stopOpacity={strength} />
          <stop offset=".25" stopColor="currentColor" stopOpacity={strength * 0.56} />
          <stop offset=".5" stopColor="currentColor" stopOpacity={strength * 0.24} />
          <stop offset=".75" stopColor="currentColor" stopOpacity={strength * 0.06} />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        {land.map(([, color, mist, from], i) => (
          <linearGradient key={i} id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={from} x2="0" y2={from + 44}>
            <stop offset="0" stopColor={color} />
            <stop offset="1" stopColor={mist} />
          </linearGradient>
        ))}
      </defs>
      <g transform={wide ? `translate(${settle})` : undefined}>
        <g className="scene-light">
          <circle cx={x} cy={y} r={radius} fill={`url(#${id}-glow)`} />
          {body}
        </g>
      </g>
      {land.map(([outline], i) => <path key={i} d={outline} fill={`url(#${id}-${i})`} />)}
      {over}
    </svg>
  );
}
