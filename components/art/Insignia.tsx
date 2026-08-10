/**
 * Devices from the series, redrawn as vectors for this edition.
 *
 * Built from flat, straight-edged forms so they hold at a 44px row as well as
 * at banner scale. The designs themselves belong to the series.
 */

export interface DeviceProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}

const GOLD = "#e0b13f";
const GOLD_DEEP = "#a97c22";

/**
 * The insignia of Emilia's camp: a heater shield carrying a barbed gold
 * starburst around a lit core.
 */
export function EmiliaInsignia({ size = 96, className, style, label }: DeviceProps) {
  const SHIELD = "M50 6 C68 6 84 10 90 13 C90 46 80 76 50 95 C20 76 10 46 10 13 C16 10 32 6 50 6 Z";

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
    >
      <defs>
        <radialGradient id="ei-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd6a8" />
          <stop offset="55%" stopColor="#f2734a" />
          <stop offset="100%" stopColor="#c2452a" />
        </radialGradient>
        <linearGradient id="ei-field" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#2a251f" />
          <stop offset="100%" stopColor="#12100e" />
        </linearGradient>
        <clipPath id="ei-clip">
          <path d={SHIELD} />
        </clipPath>
      </defs>

      <path d={SHIELD} fill="url(#ei-field)" stroke={GOLD_DEEP} strokeWidth={2} />

      <g clipPath="url(#ei-clip)" fill={GOLD}>
        {/* Crown of barbs across the chief of the shield. */}
        <path d="M50 14 L57 27 L50 24 L43 27 Z" />
        <path d="M20 18 C28 20 34 26 36 33 L28 30 L31 38 C24 33 20 26 20 18 Z" />
        <path d="M80 18 C72 20 66 26 64 33 L72 30 L69 38 C76 33 80 26 80 18 Z" />
        <path d="M38 21 C44 24 47 29 48 34 L42 32 L44 39 C39 35 37 28 38 21 Z" />
        <path d="M62 21 C56 24 53 29 52 34 L58 32 L56 39 C61 35 63 28 62 21 Z" />
        {/* The long spears that run through the core. */}
        <path d="M13 34 L46 47 L44 51 L11 40 Z" />
        <path d="M87 34 L54 47 L56 51 L89 40 Z" />
        {/* Flame barbs to either flank. */}
        <path d="M16 46 C24 48 32 52 36 57 L27 55 L30 63 C22 59 17 53 16 46 Z" />
        <path d="M84 46 C76 48 68 52 64 57 L73 55 L70 63 C78 59 83 53 84 46 Z" />
        {/* The blade running to the point. */}
        <path d="M50 62 L57 74 L52 72 L52 90 L48 90 L48 72 L43 74 Z" />
        <path d="M36 66 C41 70 45 76 46 82 L40 78 L41 86 C36 80 35 72 36 66 Z" />
        <path d="M64 66 C59 70 55 76 54 82 L60 78 L59 86 C64 80 65 72 64 66 Z" />
      </g>

      <ellipse cx={50} cy={50} rx={10} ry={14} fill="url(#ei-core)" />
      <ellipse cx={50} cy={50} rx={10} ry={14} stroke={GOLD} strokeWidth={2.2} />
    </svg>
  );
}
