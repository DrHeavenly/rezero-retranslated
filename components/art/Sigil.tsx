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
 * The library page's centrepiece: the same visual language as a seal, drawn
 * larger and with more courses so it can carry a page on its own.
 */
export function Crest({ size = 160, className }: { size?: number; className?: string }) {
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
      {/* Four-pointed star, the mark used as the site's own device. */}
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
