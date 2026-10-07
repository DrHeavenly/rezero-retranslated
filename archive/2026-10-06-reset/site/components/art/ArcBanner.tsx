import { arcPalette } from "@/lib/palette";
import { ArcSigil } from "@/components/art/Sigil";

/**
 * The plate at the head of an arc: a device in the arc's own colours, and the
 * title type sitting beside it.
 *
 * The device used to stand on a painted field — a full-bleed SVG wash in the
 * arc's two colours, with a different motif per arc, at 0.16/0.06/0.18 opacity.
 * It was there so arcs could be told apart at a glance, but the sigil already
 * does that, and a coloured gradient sitting directly behind a title is texture
 * under text: on the slate ground it reads as a smudge rather than as a field.
 * The plate is now flat, and the arc's colour is concentrated in the one object
 * on the page that is meant to be looked at rather than read past.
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
  const { primary } = arcPalette(arc);

  return (
    <div
      className={`plate px-5 py-7 sm:px-8 sm:py-9 ${className}`}
      style={{ "--section-accent": primary } as React.CSSProperties}
    >
      <div className="flex items-center gap-5 sm:gap-7">
        <div className="shrink-0">
          <ArcSigil arc={arc} size={92} className="size-[68px] opacity-95 sm:size-[92px]" />
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

