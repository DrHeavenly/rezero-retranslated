import { arcPalette } from "@/lib/palette";
import { ArcSigil, polar } from "@/components/art/Sigil";

/**
 * The plate at the head of an arc.
 *
 * A painted field in the arc's own two colours, a device standing on it, and
 * the title type sitting beside them. The field is drawn rather than
 * photographed: no licensed Re:Zero art exists for this site, so every arc gets
 * a composition built from the same vocabulary as the seals — rays, horizons,
 * drifting motes — arranged differently per arc so arcs are told apart at a
 * glance rather than by reading the number.
 *
 * Text is deliberately *not* inside the SVG: it stays selectable, translatable,
 * and readable to a screen reader, and it re-flows on a phone.
 */

export interface ArcBannerProps {
  arc: number;
  /** Rendered beside the device — the arc's eyebrow, title and blurb. */
  children: React.ReactNode;
  className?: string;
}

export default function ArcBanner({ arc, children, className = "" }: ArcBannerProps) {
  const { primary, secondary } = arcPalette(arc);

  return (
    <div
      className={`plate px-5 py-7 sm:px-8 sm:py-9 ${className}`}
      style={{ "--section-accent": primary } as React.CSSProperties}
    >
      <ArcField arc={arc} primary={primary} secondary={secondary} />

      <div className="relative flex items-center gap-5 sm:gap-7">
        <div className="shrink-0">
          <ArcSigil arc={arc} size={92} className="size-[68px] opacity-95 sm:size-[92px]" />
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

/**
 * The painted field behind the device. Four treatments, assigned by arc, so the
 * library does not become ten copies of one gradient.
 */
function ArcField({
  arc,
  primary,
  secondary,
}: {
  arc: number;
  primary: string;
  secondary: string;
}) {
  const gid = `arcfield-${arc}`;

  return (
    <svg
      viewBox="0 0 400 120"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full"
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={`${gid}-wash`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={primary} stopOpacity={0.16} />
          <stop offset="55%" stopColor={secondary} stopOpacity={0.06} />
          <stop offset="100%" stopColor={primary} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="0.2" cy="0.15" r="0.9">
          <stop offset="0%" stopColor={secondary} stopOpacity={0.18} />
          <stop offset="100%" stopColor={secondary} stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect width={400} height={120} fill={`url(#${gid}-wash)`} />
      <rect width={400} height={120} fill={`url(#${gid}-glow)`} />
      <FieldMotif arc={arc} primary={primary} secondary={secondary} />
    </svg>
  );
}

function FieldMotif({
  arc,
  primary,
  secondary,
}: {
  arc: number;
  primary: string;
  secondary: string;
}) {
  // Imperial arcs (Vollachia) get a sunburst — the Empire's own iconography.
  if (arc === 7 || arc === 8) {
    return (
      <g opacity={0.5}>
        {Array.from({ length: 17 }, (_, i) => {
          const [x, y] = polar(330, 60, 240, -60 + i * 7.5);
          return (
            <line
              key={i}
              x1={330}
              y1={60}
              x2={x}
              y2={y}
              stroke={i % 2 === 0 ? primary : secondary}
              strokeWidth={i % 2 === 0 ? 1 : 0.6}
              opacity={0.32}
            />
          );
        })}
        <line x1={0} y1={97} x2={400} y2={97} stroke={primary} strokeWidth={0.75} opacity={0.35} />
        <line x1={0} y1={101} x2={400} y2={101} stroke={secondary} strokeWidth={0.5} opacity={0.2} />
      </g>
    );
  }

  // Tower and star arcs get a night field of motes.
  if (arc === 6 || arc === 9) {
    return (
      <g>
        {Array.from({ length: 26 }, (_, i) => {
          const x = ((i * 79) % 380) + 12;
          const y = ((i * 43) % 96) + 10;
          const r = i % 5 === 0 ? 1.6 : 0.9;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 3 === 0 ? secondary : primary}
              opacity={i % 4 === 0 ? 0.5 : 0.26}
            />
          );
        })}
      </g>
    );
  }

  // Water and sanctuary arcs get long horizontal strata.
  if (arc === 4 || arc === 5) {
    return (
      <g opacity={0.4}>
        {[26, 44, 62, 80, 98].map((y, i) => (
          <line
            key={y}
            x1={-10}
            y1={y}
            x2={410}
            y2={y - 6}
            stroke={i % 2 === 0 ? primary : secondary}
            strokeWidth={i % 2 === 0 ? 0.9 : 0.5}
            opacity={0.4}
          />
        ))}
      </g>
    );
  }

  // Everything else: a quiet raked hatch, so the plate still has a surface.
  return (
    <g opacity={0.3}>
      {Array.from({ length: 14 }, (_, i) => (
        <line
          key={i}
          x1={i * 32 - 40}
          y1={-10}
          x2={i * 32 + 30}
          y2={130}
          stroke={i % 3 === 0 ? secondary : primary}
          strokeWidth={i % 3 === 0 ? 0.8 : 0.45}
          opacity={0.32}
        />
      ))}
    </g>
  );
}
