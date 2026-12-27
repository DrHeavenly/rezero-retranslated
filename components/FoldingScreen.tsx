import Link from "next/link";
import type { CSSProperties } from "react";
import { coverFont } from "@/components/Cover";
import { ScreenPanel } from "@/components/Scene";
import type { IfRoute } from "@/lib/ifStories";
import { coverCloth } from "@/lib/palette";

/** The IF routes as one folding screen: the same mountains across every panel, under eight skies (components/Scene.tsx). */
export default function FoldingScreen({ routes }: { routes: IfRoute[] }) {
  return (
    <ul className="screen">
      {routes.map(({ route, name, nameJa, parts }, i) => {
        const { ground, low, on } = coverCloth(route);
        return (
          <li key={route}>
            <Link href={`/if/${parts[0].story}`}>
              <span className="panel" aria-hidden="true" style={{ "--ground": ground, "--low": low, "--on": on } as CSSProperties}>
                <ScreenPanel volume={route} place={i} />
                <span className={`panel-title ${coverFont.className}`} lang="ja">{nameJa.split("・").map((column) => <span key={column}>{column}</span>)}</span>
              </span>
              <span className="panel-name">{name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
