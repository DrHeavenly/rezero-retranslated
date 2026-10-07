import type { CSSProperties, ReactNode } from "react";
import { arcPalette } from "@/lib/palette";
import { ArcSigil } from "@/components/art/Sigil";
import { ArcBackdrop } from "@/components/art/ArcEmblem";

export interface ArcBannerProps {
  arc: number;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

export default function ArcBanner({ arc, children, action, className = "" }: ArcBannerProps) {
  const { primary, secondary } = arcPalette(arc);
  return (
    <div className={`arc-banner glass ${className}`} data-arc={arc} style={{ "--arc-color": primary, "--arc-secondary": secondary } as CSSProperties}>
      <ArcBackdrop arc={arc} />
      <span className="arc-folio" aria-hidden="true">{String(arc).padStart(2, "0")}</span>
      <div className="arc-emblem" aria-hidden="true"><ArcSigil arc={arc} size={112} /></div>
      <div className="arc-banner-copy">{children}</div>
      {action && <div className="arc-banner-action">{action}</div>}
    </div>
  );
}
