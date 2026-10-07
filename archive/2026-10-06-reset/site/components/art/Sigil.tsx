/**
 * Original vector artwork: heraldic "seals" used as per-arc and per-IF-route
 * imagery, plus the larger crest on the library page.
 *
 * Everything here is drawn from primitives at render time and seeded by a
 * string, so each arc and each route gets a figure that is distinct, stable
 * across builds, and ours to ship. No external image assets are involved.
 *
 * These are decorative. Meaning lives in the text; the seal is a landmark that
 * makes a row recognisable at a glance, so pages default to aria-hidden and let
 * the calling page supply a label only where the art carries real information.
 */

import { arcPalette } from "@/lib/palette";

/** FNV-1a, so a slug maps to a stable figure without pulling in a dependency. */
function hash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Small deterministic PRNG stream off a seed, for the varied figures below. */
function stream(seed: string) {
  let s = hash(seed) || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 0x100000000;
  };
}

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

export function polygonPoints(cx: number, cy: number, r: number, n: number, rot = 0): string {
  return Array.from({ length: n }, (_, i) => polar(cx, cy, r, rot + (360 / n) * i))
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");
}

export interface SigilProps {
  /** Anything stable — an arc slug, a story slug. Decides the figure. */
  seed: string;
  /** Rendered pixel size (the viewBox is always 100×100). */
  size?: number;
  className?: string;
  /** Inline style, chiefly so a caller can set the figure's `color`. */
  style?: React.CSSProperties;
  /** Set when the figure is meaningful enough to announce; otherwise decorative. */
  label?: string;
  /** Ring is drawn broken, for IF routes — a timeline that does not close. */
  broken?: boolean;
}

export interface ArcSigilProps {
  arc: number;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}

/**
 * A deliberately authored seal for each main-story arc. The shared rings keep
 * the library cohesive; the centre device and paired colours belong to the
 * arc's setting and dramatic identity rather than to a random seed.
 */
export function ArcSigil({ arc, size = 56, className, style, label }: ArcSigilProps) {
  const palette = arcPalette(arc);
  const ticks = Array.from({ length: 8 + arc }, (_, i) => {
    const a = (360 / (8 + arc)) * i + arc * 7;
    const [x1, y1] = polar(50, 50, 39, a);
    const [x2, y2] = polar(50, 50, i % 2 === 0 ? 45 : 42.5, a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx={50} cy={50} r={46} stroke={palette.primary} strokeWidth={0.9} opacity={0.72} />
      <circle
        cx={50}
        cy={50}
        r={39}
        stroke={palette.secondary}
        strokeWidth={0.65}
        strokeDasharray={`${9 + arc} ${3 + (arc % 3)}`}
        opacity={0.48}
        transform={`rotate(${arc * 11} 50 50)`}
      />
      <g stroke={palette.primary} strokeWidth={0.8} opacity={0.48}>
        {ticks}
      </g>
      <ArcMotif arc={arc} primary={palette.primary} secondary={palette.secondary} />
    </svg>
  );
}

function ArcMotif({
  arc,
  primary,
  secondary,
}: {
  arc: number;
  primary: string;
  secondary: string;
}) {
  switch (arc) {
    case 1: // Felt's stolen dragon insignia, caught between two blades
      return (
        <g>
          <path d="M50 25 66 44 58 68 50 76 42 68 34 44Z" stroke={secondary} strokeWidth={1.8} />
          <path d="M50 30 60 45 55 64 50 70 45 64 40 45Z" fill={secondary} opacity={0.22} />
          <path d="m30 68 15-19M70 68 55 49" stroke={primary} strokeWidth={2} />
          <path d="m27 72 7-2-5-5M73 72l-7-2 5-5" stroke={primary} strokeWidth={1.4} />
          <circle cx={50} cy={47} r={3.2} fill={primary} stroke="none" />
        </g>
      );
    case 2: // Roswaal's mansion, with the twins' paired windows
      return (
        <g>
          <path d="M30 46 50 28 70 46v27H30Z" stroke={primary} strokeWidth={1.6} />
          <path d="M25 47 50 24 75 47" stroke={secondary} strokeWidth={1.4} />
          <path d="M45 73V57h10v16" stroke={secondary} strokeWidth={1.3} />
          <rect x={35} y={49} width={7} height={9} fill={primary} opacity={0.72} stroke="none" />
          <rect x={58} y={49} width={7} height={9} fill={secondary} opacity={0.8} stroke="none" />
          <path d="M32 64h36" stroke={primary} strokeWidth={0.8} opacity={0.6} />
        </g>
      );
    case 3: // The Royal Selection: crown over an upright knight's sword
      return (
        <g>
          <path d="M34 42 39 30l11 9 11-9 5 12-5 8H39Z" fill={secondary} opacity={0.28} stroke={secondary} strokeWidth={1.4} />
          <path d="M50 23v51M42 50h16M50 74l-5-9h10Z" stroke={primary} strokeWidth={1.9} />
          <circle cx={39} cy={30} r={2} fill={secondary} stroke="none" />
          <circle cx={50} cy={38} r={2} fill={secondary} stroke="none" />
          <circle cx={61} cy={30} r={2} fill={secondary} stroke="none" />
        </g>
      );
    case 4: // Sanctuary crystal, crossed by a frozen contract-star
      return (
        <g>
          <path d="m50 23 18 13 7 22-25 19-25-19 7-22Z" fill={primary} opacity={0.14} stroke={primary} strokeWidth={1.4} />
          <path d="M50 29v42M31 50h38M37 37l26 26M63 37 37 63" stroke={secondary} strokeWidth={1.35} />
          <path d="m50 29-4 6m4-6 4 6M50 71l-4-6m4 6 4-6M31 50l6-4m-6 4 6 4M69 50l-6-4m6 4-6 4" stroke={secondary} strokeWidth={1} />
          <circle cx={50} cy={50} r={5} fill={primary} opacity={0.8} stroke="none" />
        </g>
      );
    case 5: // Priestella's five watergates and the stars they frame
      return (
        <g>
          <path d="M50 24 57 42 76 43 61 55 66 74 50 63 34 74 39 55 24 43 43 42Z" stroke={secondary} strokeWidth={1.5} />
          <path d="M24 55c8-7 14 7 22 0s14 7 22 0 11 1 11 1M27 64c7-6 13 6 20 0s13 6 20 0" stroke={primary} strokeWidth={1.5} />
          <circle cx={50} cy={49} r={4} fill={secondary} stroke="none" opacity={0.8} />
        </g>
      );
    case 6: // Pleiades Watchtower beneath its six guiding stars
      return (
        <g>
          <path d="M40 72h20L57 38H43ZM44 38l6-13 6 13M37 72h26" stroke={primary} strokeWidth={1.6} />
          <path d="M45 51h10M43 61h14" stroke={secondary} strokeWidth={1.15} />
          {[28, 38, 50, 62, 72, 50].map((x, i) => {
            const y = i === 5 ? 17 : i % 2 === 0 ? 29 : 23;
            return <circle key={i} cx={x} cy={y} r={i === 5 ? 2.4 : 1.7} fill={secondary} stroke="none" />;
          })}
        </g>
      );
    case 7: // The wolf-country: watchful eyes beneath a crescent moon
      return (
        <g>
          <path d="m30 35 13 6 7-15 7 15 13-6-5 25-15 15-15-15Z" fill={primary} opacity={0.16} stroke={primary} strokeWidth={1.7} />
          <path d="m39 51 7 2M61 51l-7 2M44 65l6 4 6-4" stroke={secondary} strokeWidth={1.6} />
          <path d="M65 24a10 10 0 1 0 8 16 12 12 0 0 1-8-16Z" fill={secondary} opacity={0.82} stroke="none" />
        </g>
      );
    case 8: // Vincent's Vollachia: imperial sun and a ruler's blade
      return (
        <g>
          <circle cx={50} cy={44} r={15} fill={secondary} opacity={0.2} stroke={secondary} strokeWidth={1.4} />
          {Array.from({ length: 12 }, (_, i) => {
            const [x1, y1] = polar(50, 44, 18, i * 30);
            const [x2, y2] = polar(50, 44, 24, i * 30);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={secondary} strokeWidth={1.25} />;
          })}
          <path d="M50 25v49M43 55h14M50 74l-5-9h10Z" stroke={primary} strokeWidth={2.1} />
          <circle cx={50} cy={44} r={4} fill={primary} stroke="none" />
        </g>
      );
    case 9: // One unnamed star, its orbit opened rather than erased
      return (
        <g>
          <path d="M50 25 56 43 75 43 60 54 66 73 50 62 34 73 40 54 25 43 44 43Z" fill={secondary} opacity={0.8} stroke="none" />
          <path d="M24 59c10 19 42 23 56 1M21 53c-2-13 7-26 20-31" stroke={primary} strokeWidth={1.6} />
          <circle cx={78} cy={60} r={2.5} fill={primary} stroke="none" />
          <circle cx={22} cy={53} r={1.8} fill={secondary} stroke="none" />
        </g>
      );
    case 10: // The Lion King's mane and crown
      return (
        <g>
          <path d="M50 22 58 29 69 27 72 38 80 46 74 56 74 68 62 71 50 78 38 71 26 68 26 56 20 46 28 38 31 27 42 29Z" fill={primary} opacity={0.22} stroke={primary} strokeWidth={1.3} />
          <path d="M35 43 39 31l11 8 11-8 4 12-5 6H40Z" stroke={secondary} strokeWidth={1.5} />
          <path d="M37 50c1 17 7 23 13 23s12-6 13-23M39 55l7 2M61 55l-7 2M44 65l6 4 6-4" stroke={primary} strokeWidth={1.65} />
          <circle cx={39} cy={31} r={1.8} fill={secondary} stroke="none" />
          <circle cx={50} cy={39} r={1.8} fill={secondary} stroke="none" />
          <circle cx={61} cy={31} r={1.8} fill={secondary} stroke="none" />
        </g>
      );
    default:
      return (
        <path
          d="M50 27 57 43 73 50 57 57 50 73 43 57 27 50 43 43Z"
          fill={primary}
          opacity={0.82}
          stroke="none"
        />
      );
  }
}

/**
 * A ringed seal: two rules of ring, a tick course, a polygon, and an inner
 * figure chosen by seed. Strokes inherit `currentColor` so a caller sets the
 * whole piece's colour with a text class.
 */
export function Sigil({ seed, size = 56, className, style, label, broken = false }: SigilProps) {
  const rand = stream(seed);
  const spokes = 6 + Math.floor(rand() * 7); // 6–12
  const sides = 3 + Math.floor(rand() * 5); // 3–7
  const rot = rand() * 360;
  const figure = Math.floor(rand() * 5);
  const innerR = 17 + rand() * 5;

  const ticks = Array.from({ length: spokes }, (_, i) => {
    const a = (360 / spokes) * i + rot;
    const [x1, y1] = polar(50, 50, 38, a);
    const [x2, y2] = polar(50, 50, i % 2 === 0 ? 43 : 41, a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
  });

  const studs = Array.from({ length: sides }, (_, i) => {
    const [x, y] = polar(50, 50, 33, rot + (360 / sides) * i);
    return <circle key={i} cx={x} cy={y} r={1.5} fill="currentColor" stroke="none" />;
  });

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
    >
      {/* Outer ring — left open at the top for IF routes. */}
      <circle
        cx={50}
        cy={50}
        r={46}
        strokeWidth={0.75}
        opacity={0.55}
        strokeDasharray={broken ? "60 18" : undefined}
        transform={broken ? "rotate(-8 50 50)" : undefined}
      />
      <circle cx={50} cy={50} r={38} strokeWidth={0.5} opacity={0.35} />
      <g opacity={0.6}>{ticks}</g>
      <polygon points={polygonPoints(50, 50, 33, sides, rot)} strokeWidth={0.75} opacity={0.5} />
      <g opacity={0.75}>{studs}</g>
      <InnerFigure variant={figure} r={innerR} />
    </svg>
  );
}

/** The five centre figures a seal can take. */
function InnerFigure({ variant, r }: { variant: number; r: number }) {
  switch (variant) {
    case 0: // four-pointed star
      return (
        <path
          d={`M50 ${50 - r} Q52.5 47.5 ${50 + r} 50 Q52.5 52.5 50 ${50 + r} Q47.5 52.5 ${50 - r} 50 Q47.5 47.5 50 ${50 - r} Z`}
          fill="currentColor"
          stroke="none"
          opacity={0.85}
        />
      );
    case 1: // nested crescents
      return (
        <g opacity={0.85}>
          <circle cx={50} cy={50} r={r} strokeWidth={1.25} />
          <path d={`M${50 - r} 50 A ${r} ${r} 0 0 0 ${50 + r} 50`} strokeWidth={1.25} />
        </g>
      );
    case 2: // eye
      return (
        <g opacity={0.85}>
          <path
            d={`M${50 - r} 50 Q50 ${50 - r * 0.8} ${50 + r} 50 Q50 ${50 + r * 0.8} ${50 - r} 50 Z`}
            strokeWidth={1.1}
          />
          <circle cx={50} cy={50} r={r * 0.3} fill="currentColor" stroke="none" />
        </g>
      );
    case 3: // crossed bars over a ring
      return (
        <g opacity={0.85}>
          <circle cx={50} cy={50} r={r * 0.75} strokeWidth={1.1} />
          <line x1={50} y1={50 - r} x2={50} y2={50 + r} strokeWidth={1.1} />
          <line x1={50 - r} y1={50} x2={50 + r} y2={50} strokeWidth={1.1} />
        </g>
      );
    default: // rotated square in a ring
      return (
        <g opacity={0.85}>
          <circle cx={50} cy={50} r={r * 0.95} strokeWidth={0.75} opacity={0.6} />
          <polygon points={polygonPoints(50, 50, r * 0.7, 4, 45)} strokeWidth={1.25} />
          <circle cx={50} cy={50} r={2} fill="currentColor" stroke="none" />
        </g>
      );
  }
}

/**
 * The four-pointed star device, drawn large enough to carry a page on its own.
 *
 * The star belongs to the edition rather than to the series, and reads at any
 * size, so it carries the library page, the header wordmark and the tab icon
 * alike.
 */
export function Crest({
  size = 160,
  className,
  style,
}: {
  size?: number;
  className?: string;
  /** The crest draws in `currentColor`; callers set the hue here. */
  style?: React.CSSProperties;
}) {
  const spokes = 24;
  const ticks = Array.from({ length: spokes }, (_, i) => {
    const a = (360 / spokes) * i;
    const long = i % 3 === 0;
    const [x1, y1] = polar(50, 50, 40, a);
    const [x2, y2] = polar(50, 50, long ? 46 : 43.5, a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={long ? 0.9 : 0.5} />;
  });

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      role="presentation"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <circle cx={50} cy={50} r={48} strokeWidth={0.5} opacity={0.25} />
      <circle cx={50} cy={50} r={40} strokeWidth={0.75} opacity={0.45} />
      <g opacity={0.5}>{ticks}</g>
      <polygon points={polygonPoints(50, 50, 34, 4, 0)} strokeWidth={0.6} opacity={0.35} />
      <polygon points={polygonPoints(50, 50, 34, 4, 45)} strokeWidth={0.6} opacity={0.35} />
      <circle cx={50} cy={50} r={26} strokeWidth={0.75} opacity={0.5} />
      <path
        d="M50 22 Q54 46 78 50 Q54 54 50 78 Q46 54 22 50 Q46 46 50 22 Z"
        fill="currentColor"
        stroke="none"
        opacity={0.9}
      />
      {[0, 90, 180, 270].map((a) => {
        const [x, y] = polar(50, 50, 34, a + 45);
        return <circle key={a} cx={x} cy={y} r={1.75} fill="currentColor" stroke="none" opacity={0.7} />;
      })}
    </svg>
  );
}

/**
 * Scene-break ornament — a ruled line broken by a small device. Replaces the
 * bare `* * *` the prose renderer used to emit.
 */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 16"
      className={className}
      role="presentation"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
    >
      <line x1={8} y1={8} x2={94} y2={8} opacity={0.35} />
      <line x1={146} y1={8} x2={232} y2={8} opacity={0.35} />
      <polygon points="120,2 126,8 120,14 114,8" fill="currentColor" stroke="none" opacity={0.8} />
      <circle cx={104} cy={8} r={1.75} fill="currentColor" stroke="none" opacity={0.55} />
      <circle cx={136} cy={8} r={1.75} fill="currentColor" stroke="none" opacity={0.55} />
    </svg>
  );
}
