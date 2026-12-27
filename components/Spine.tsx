import type { CSSProperties } from "react";
import { coverFont } from "@/components/Cover";
import { Light } from "@/components/Scene";
import { coverCloth, type Volume } from "@/lib/palette";

/** A volume standing spine out: its cloth, the Japanese name, the light from its cover, and the English name, turned as on a spine. */
export default function Spine({ volume, name, nameJa }: { volume: Volume; name: string; nameJa: string }) {
  const { ground, on } = coverCloth(volume);
  return (
    <span className="spine" style={{ "--ground": ground, "--on": on } as CSSProperties}>
      <span className={`spine-ja ${coverFont.className}`} lang="ja" aria-hidden="true">{nameJa.replace("・", "")}</span>
      <Light volume={volume} />
      <span className="spine-name">{name}</span>
    </span>
  );
}
