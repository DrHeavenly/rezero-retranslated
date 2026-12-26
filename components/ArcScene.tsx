import type { ReactNode } from "react";
import { arcGround } from "@/lib/palette";

/*
 * Each arc's setting, seen from far off, after the landscape prints of Hasui and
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
  for (let x = left + across; x <= 206; x += across) {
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

interface Scene {
  /** The light: where it is, how far its glow reaches, and the light itself. */
  glow: [x: number, y: number, radius: number, strength: number];
  body: ReactNode;
  /** The land, far to near: each outline, its colour, and the mist it fades into at its foot. */
  layers: (left: number) => [outline: string, color: string, mist: string, from: number][];
  /** Where the light moves for the wide cut. */
  settle: string;
}

const STARS = Array.from({ length: 34 }, (_, i) => {
  const at = noise(3);
  return `M${n(100 + 98 * at(i * 7.3))} ${n(100 + 96 * at(i * 11.7 + 400))}h0`;
}).join("");

const SCENES: Record<number, Scene> = {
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
      [spires(232, [[44, 16, 3], [51, 25, 2.4], [58, 34, 3], [65, 42, 2.4], [73, 62, 4], [81, 45, 2.6], [88, 34, 3], [95, 24, 2.4], [102, 16, 3]]) + "M30 246L38 228H54L58 220H90L94 228H108L116 246Z" + range(left, 238, 10, 36, 44), "#b98434", "#d3a251", 196],
      [forest(left, 268, 16, 58, 13, 47), "#946324", "#ac7833", 246],
      [forest(left, 300, 16, 60, 24, 52), "#5f3c14", "#6d471a", 272],
    ],
    settle: "0 18",
  },
};

const PLAIN: Scene = { glow: [70, 180, 80, 0.3], body: <circle cx="70" cy="180" r="26" />, layers: () => [], settle: "0 0" };

/** `wide` cuts the scene as a panorama with its light toward the right; `width` is for lib/og.tsx, which has no stylesheet. */
export default function ArcScene({ arc, wide = false, width }: { arc: number; wide?: boolean; width?: number }) {
  const { glow: [x, y, radius, strength], body, layers, settle } = SCENES[arc] ?? PLAIN;
  const id = `scene-${arc}${wide ? "w" : ""}`;
  const land = layers(wide ? -404 : -4);
  // Plain elements only, no fragments or components: the share-image renderer cannot draw those in an <svg>.
  return (
    <svg viewBox={wide ? "-370 140 520 148" : "0 0 200 300"} preserveAspectRatio="xMaxYMax slice" width={width} height={width && width * 1.5} fill="currentColor" aria-hidden="true" style={{ color: arcGround(arc).body }}>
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
    </svg>
  );
}
