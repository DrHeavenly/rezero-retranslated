/**
 * The Pleiades — the site's device.
 *
 * すばる is the Japanese name of this cluster, so the mark that stands for this
 * edition is the thing the protagonist is named after. It is a real object and
 * a specific one: the nine stars below sit at their true J2000 positions,
 * projected onto a tangent plane, and each radius comes from its actual visual
 * magnitude — so Alcyone dominates, Celaeno and Asterope sit faint, and the
 * cluster keeps the lopsided little-dipper shape you would see through
 * binoculars rather than a tidy invented pattern.
 *
 * One form at every size: the brightest five, enlarged, joined by heavy
 * strokes. It was drawn for the header, where the whole figure is 22px and
 * anything finer reads as lint, and it turned out to be the version worth
 * keeping — so the library page uses the same figure rather than a richer
 * sibling that has to be maintained beside it.
 *
 * Cropped to the cluster's own bounds so the figure fills its box. Nothing
 * moves: this is a reading site.
 */

interface Star {
  n: string;
  x: number;
  y: number;
  r: number;
}

/** Derived from J2000 catalogue positions; radius scaled from visual magnitude. */
const STARS: Star[] = [
  { n: "Alcyone", x: 41.5, y: 61.1, r: 3.5 },
  { n: "Atlas", x: 12.4, y: 65.1, r: 2.89 },
  { n: "Electra", x: 86.8, y: 60.5, r: 2.83 },
  { n: "Maia", x: 70.3, y: 41.1, r: 2.69 },
  { n: "Merope", x: 61.6, y: 73.0, r: 2.47 },
  { n: "Taygeta", x: 81.0, y: 33.6, r: 2.34 },
  { n: "Pleione", x: 12.0, y: 58.7, r: 1.73 },
  { n: "Celaeno", x: 88.0, y: 47.1, r: 1.41 },
  { n: "Asterope", x: 68.8, y: 27.0, r: 1.15 },
];

/** The asterism as the eye joins it: the bowl, then the handle out to Atlas. */
const ASTERISM: [string, string][] = [
  ["Taygeta", "Maia"],
  ["Maia", "Alcyone"],
  ["Alcyone", "Merope"],
  ["Merope", "Electra"],
  ["Electra", "Celaeno"],
  ["Celaeno", "Taygeta"],
  ["Alcyone", "Atlas"],
];

const byName = (n: string) => STARS.find((s) => s.n === n)!;

/** Cropped to the cluster, so the figure fills its box at any size. */
const VIEW_BOX = "6 22 88 56";

export interface PleiadesProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}

/** The brightest five; the faint four do not survive being drawn small. */
const SHOWN = STARS.filter((s) => s.r >= 2.3);

export default function Pleiades({ size = 160, className, style, label }: PleiadesProps) {
  return (
    <svg
      viewBox={VIEW_BOX}
      width={size}
      height={size}
      className={className}
      style={style}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="none"
    >
      <g stroke="currentColor" strokeWidth={1.4} opacity={0.5} strokeLinecap="round">
        {ASTERISM.filter(
          // Lines only between stars that are actually drawn.
          ([a, b]) => SHOWN.some((s) => s.n === a) && SHOWN.some((s) => s.n === b),
        ).map(([a, b]) => {
          const s = byName(a);
          const t = byName(b);
          return <line key={`${a}-${b}`} x1={s.x} y1={s.y} x2={t.x} y2={t.y} />;
        })}
      </g>

      {SHOWN.map((s) => (
        <circle key={s.n} cx={s.x} cy={s.y} r={Number((s.r * 1.9).toFixed(2))} fill="currentColor" />
      ))}
    </svg>
  );
}
