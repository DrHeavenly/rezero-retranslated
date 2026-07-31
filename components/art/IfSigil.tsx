import { Sigil, polar, polygonPoints } from "@/components/art/Sigil";

/**
 * Bespoke seals for the IF routes.
 *
 * The generic `Sigil` picks an inner figure by hash, which is fine for arcs but
 * made the routes read as variations on one another. Each route instead gets a
 * device drawn for it here, keyed to its own premise, inside a shared frame so
 * the eight still read as one set.
 *
 * All of it is original geometry — heraldic primitives (a split disc, a crown,
 * a chain, an ice crystal), nothing traced from or derived from existing art.
 *
 * The outer ring is always broken: an IF route is a timeline that does not
 * close. How it is broken varies with the route.
 */

interface EmblemSpec {
  /** Tick marks around the inner ring. */
  spokes: number;
  /** Sides of the framing polygon. */
  sides: number;
  /** Rotation of the frame, in degrees. */
  rot: number;
  /** Dash pattern for the broken outer ring. */
  dash: string;
  /** The device itself. */
  figure: React.ReactNode;
}

/* -- The devices ---------------------------------------------------------- */

/** Azamuku — the lie held in place: one face, halved and unmatched. */
const azamuku = (
  <g>
    <path d="M50 27 A23 23 0 0 0 50 73 Z" fill="currentColor" stroke="none" opacity={0.8} />
    <path d="M50 27 A23 23 0 0 1 50 73" strokeWidth={1.35} opacity={0.9} />
    <line x1={50} y1={25} x2={50} y2={75} strokeWidth={0.75} opacity={0.55} />
    <circle cx={59} cy={43} r={2} fill="currentColor" stroke="none" opacity={0.9} />
  </g>
);

/** Gluttony — a self assembled out of borrowed pieces, gaps still showing. */
const gluttony = (
  <g>
    <circle cx={50} cy={50} r={20} strokeWidth={1.6} strokeDasharray="13 7" opacity={0.9} />
    <circle cx={50} cy={50} r={13} strokeWidth={0.7} strokeDasharray="6 5" opacity={0.5} />
    <circle cx={50} cy={50} r={3.5} fill="currentColor" stroke="none" opacity={0.85} />
    {/* Fragments that never went back in. */}
    {[28, 152, 268].map((a, i) => {
      const [x, y] = polar(50, 50, 28, a);
      return (
        <polygon
          key={i}
          points={polygonPoints(x, y, 3.4, 3, a)}
          fill="currentColor"
          stroke="none"
          opacity={0.65}
        />
      );
    })}
  </g>
);

/** Greed — the cup taken, and the price arranged out of sight beneath it. */
const greed = (
  <g opacity={0.9}>
    <line x1={35} y1={40} x2={65} y2={40} strokeWidth={1.35} />
    <path d="M35 40 A15 15 0 0 0 65 40" strokeWidth={1.35} />
    <line x1={50} y1={55} x2={50} y2={66} strokeWidth={1.35} />
    <line x1={40} y1={67} x2={60} y2={67} strokeWidth={1.35} />
    <circle cx={50} cy={32} r={2.6} fill="currentColor" stroke="none" opacity={0.75} />
  </g>
);

/** Mimagau — the same shape reflected, and the reflection does not match. */
const mimagau = (
  <g>
    {/* Above the line: the figure, solid, its mark off to the left. */}
    <path d="M50 29 L63 45 H37 Z" fill="currentColor" stroke="none" opacity={0.8} />
    <circle cx={30} cy={38} r={2.1} fill="currentColor" stroke="none" opacity={0.6} />
    {/* The mirror itself. */}
    <line x1={26} y1={50} x2={74} y2={50} strokeWidth={1.4} opacity={0.9} />
    {/* Below it: the same shape comes back hollow, and the mark has changed sides. */}
    <path d="M50 71 L63 55 H37 Z" strokeWidth={1.3} opacity={0.85} />
    <circle cx={70} cy={62} r={2.1} fill="currentColor" stroke="none" opacity={0.9} />
  </g>
);

/** Pride — the vacant seat claimed; a crown worn by choice, not by right. */
const pride = (
  <g>
    <path
      d="M33 59 L33 40 L41.5 49 L50 33 L58.5 49 L67 40 L67 59 Z"
      fill="currentColor"
      stroke="none"
      opacity={0.85}
    />
    <line x1={31} y1={63} x2={69} y2={63} strokeWidth={1.5} opacity={0.9} />
    {[
      [33, 37],
      [50, 30],
      [67, 37],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2} fill="currentColor" stroke="none" opacity={0.7} />
    ))}
  </g>
);

/** Sasageru — the glacier, and the vow to speak no name aloud. */
const sasageru = (
  <g opacity={0.9}>
    {Array.from({ length: 6 }, (_, i) => {
      const a = 60 * i;
      const [xi, yi] = polar(50, 50, 7, a);
      const [xo, yo] = polar(50, 50, 23, a);
      const [bx, by] = polar(50, 50, 15, a);
      const [b1x, b1y] = polar(bx, by, 6, a - 55);
      const [b2x, b2y] = polar(bx, by, 6, a + 55);
      return (
        <g key={i}>
          <line x1={xi} y1={yi} x2={xo} y2={yo} strokeWidth={1.3} />
          <line x1={bx} y1={by} x2={b1x} y2={b1y} strokeWidth={0.9} />
          <line x1={bx} y1={by} x2={b2x} y2={b2y} strokeWidth={0.9} />
        </g>
      );
    })}
    <polygon points={polygonPoints(50, 50, 6.5, 6, 30)} strokeWidth={1} opacity={0.8} />
  </g>
);

/** Sloth — two people leave the main road and make one home together. */
const sloth = (
  <g opacity={0.9}>
    <path d="M27 40c9 0 13 8 23 17 10-9 14-17 23-17" strokeWidth={1.35} />
    <path d="M34 51 50 36l16 15v20H34Z" strokeWidth={1.4} />
    <path d="M45 71V58h10v13" strokeWidth={1.2} />
    <circle cx={42} cy={52} r={2.2} fill="currentColor" stroke="none" opacity={0.75} />
    <circle cx={58} cy={52} r={2.2} fill="currentColor" stroke="none" opacity={0.75} />
    <path d="M30 75h40" strokeWidth={0.8} opacity={0.55} />
  </g>
);

/** Wrath — courteous, absolute, and holding everyone by something. */
const wrath = (
  <g opacity={0.9}>
    {[34, 50, 66].map((cx, i) => (
      <ellipse
        key={i}
        cx={cx}
        cy={50}
        rx={10.5}
        ry={7}
        strokeWidth={i === 1 ? 1.5 : 1.2}
        opacity={i === 1 ? 1 : 0.75}
      />
    ))}
    <circle cx={50} cy={50} r={2.4} fill="currentColor" stroke="none" opacity={0.8} />
  </g>
);

const EMBLEMS: Record<string, EmblemSpec> = {
  azamuku: { spokes: 8, sides: 4, rot: 45, dash: "72 22", figure: azamuku },
  gluttony: { spokes: 12, sides: 7, rot: 0, dash: "26 12", figure: gluttony },
  greed: { spokes: 10, sides: 5, rot: 180, dash: "88 16", figure: greed },
  mimagau: { spokes: 10, sides: 8, rot: 22.5, dash: "34 18", figure: mimagau },
  pride: { spokes: 9, sides: 3, rot: 0, dash: "104 14", figure: pride },
  sasageru: { spokes: 6, sides: 6, rot: 30, dash: "46 14", figure: sasageru },
  sloth: { spokes: 8, sides: 4, rot: 45, dash: "82 18", figure: sloth },
  wrath: { spokes: 11, sides: 4, rot: 0, dash: "58 20", figure: wrath },
};

/** Routes with no bespoke device fall back to the seeded generic seal. */
export function hasIfEmblem(story: string): boolean {
  return story.toLowerCase() in EMBLEMS;
}

export default function IfSigil({
  story,
  size = 56,
  className,
  style,
  label,
}: {
  story: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}) {
  const spec = EMBLEMS[story.toLowerCase()];
  // A route added later still gets a seal, just a generated one, until a
  // device is drawn for it here.
  if (!spec) {
    return (
      <Sigil
        seed={`if-${story}`}
        size={size}
        broken
        className={className}
        style={style}
        label={label}
      />
    );
  }

  const ticks = Array.from({ length: spec.spokes }, (_, i) => {
    const a = (360 / spec.spokes) * i + spec.rot;
    const [x1, y1] = polar(50, 50, 38, a);
    const [x2, y2] = polar(50, 50, i % 2 === 0 ? 43 : 41, a);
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
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Broken outer ring — the timeline that does not close. */}
      <circle
        cx={50}
        cy={50}
        r={46}
        strokeWidth={0.75}
        opacity={0.55}
        strokeDasharray={spec.dash}
        transform="rotate(-8 50 50)"
      />
      <circle cx={50} cy={50} r={38} strokeWidth={0.5} opacity={0.35} />
      <g opacity={0.6}>{ticks}</g>
      <polygon
        points={polygonPoints(50, 50, 33, spec.sides, spec.rot)}
        strokeWidth={0.75}
        opacity={0.4}
      />
      {spec.figure}
    </svg>
  );
}
