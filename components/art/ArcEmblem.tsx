import type { CSSProperties } from "react";

/** Original decorative illustrations; the arc titles carry the accessible meaning. */
export default function ArcEmblem({ arc, size = 100, className, style, label }: {
  arc: number; size?: number; className?: string; style?: CSSProperties; label?: string;
}) {
  return <svg viewBox="0 0 120 120" width={size} height={size} className={className} style={style}
    fill="none" strokeLinecap="round" strokeLinejoin="round" role={label ? "img" : "presentation"}
    aria-label={label} aria-hidden={label ? undefined : true}>
    {arc === 7 && <g>
      <path d="M17 95C9 70 13 42 30 23M103 95c8-25 4-53-13-72" stroke="#6b997a" strokeWidth="1.5" opacity=".6" />
      <path d="m16 70-7-12 12 5m-6-12-3-13 12 7m-6-12 1-13 9 9m76 39 7-12-12 5m6-12 3-13-12 7m6-12-1-13-9 9" stroke="#6b997a" strokeWidth="1.5" />
      <path d="M34 41 28 16l19 17M86 41l6-25-19 17" fill="#e6d8c1" stroke="#bcb19e" strokeWidth="1.4" />
      <path d="M60 29C47 26 33 33 30 45l5 32 25 28 25-28 5-32C87 33 73 26 60 29Z" fill="#ede4d4" stroke="#d3c1a8" strokeWidth="1.6" />
      <path d="M60 29c13-3 27 4 30 16l-5 32-25 28Z" fill="#b94e45" />
      <path d="m35 44 16 5 4 12-18-8m48-9-16 5-4 12 18-8" fill="#2c3534" />
      <path d="m39 50 10 4m32-4-10 4" stroke="#e6b977" strokeWidth="2" />
      <path d="m60 50-7 25 7-3 7 3Z" fill="#2c3534" opacity=".7" />
      <path d="m43 80 17 5 17-5-6 13H49Z" fill="#2c3534" />
      <path d="m47 82 3 6 4-4m19-2-3 6-4-4" stroke="#ede4d4" strokeWidth="2" />
      <path d="m33 62 12 7-7 6m49-13-12 7 7 6M60 33v10" stroke="#d99a70" strokeWidth="1.8" />
    </g>}
    {arc === 8 && <g>
      <circle cx="60" cy="56" r="32" stroke="#dca964" strokeWidth="1" opacity=".55" />
      <circle cx="60" cy="56" r="25" stroke="#dca964" strokeWidth=".7" strokeDasharray="3 5" opacity=".6" />
      {[0,45,90,135,180,225,270,315].map(a => <path key={a} d="M60 13v8m-3-4 3-4 3 4" stroke="#dca964" strokeWidth="1.3" transform={`rotate(${a} 60 56)`} />)}
      <path d="M45 85C23 66 47 50 36 36c20 7 16 19 21 21C48 38 65 32 61 13c23 19 6 31 17 43 7-11 10-12 10-23 15 25 15 43-10 58Z" fill="#d46b4d" opacity=".28" />
      <path d="M50 80c-12-10-4-22-1-27 0 12 8 10 9 17 8-14 2-22 11-35-2 24 16 27 5 46" stroke="#edaa68" strokeWidth="1.5" />
      <path d="m60 18-7 54 7 8 7-8Z" fill="#f0c27b" stroke="#f6dca7" strokeWidth="1" />
      <path d="M60 24v51" stroke="#fff0cd" strokeWidth="1.5" />
      <path d="m40 80 20-5 20 5-4 4-16-3-16 3Z" fill="#d9a359" stroke="#f0c27b" strokeWidth="1" />
      <path d="M57 82h6v18h-6Z" fill="#843e42" stroke="#dfac6b" strokeWidth="1.4" />
      <path d="m60 98-5 6 5 6 5-6Z" fill="#e1b577" />
      <path d="m24 91 3-5m70-61 3-5M90 99l3-6M21 35l-3-4" stroke="#edaa68" strokeWidth="1.8" />
    </g>}
    {arc === 9 && <g>
      <path d="m15 75 14-38 30-22 34 24 13 41-46 27Z" stroke="#889bbd" strokeWidth=".8" opacity=".6" />
      <path d="m29 37 31 23 33-21M15 75l45-15 46 20M60 60v47" stroke="#889bbd" strokeWidth=".6" opacity=".4" />
      <ellipse cx="60" cy="60" rx="49" ry="20" stroke="#a8b7d9" strokeWidth="1.1" transform="rotate(-30 60 60)" strokeDasharray="82 17 24 12" />
      <path d="m60 20 8 28 22-18-18 22 28 8-28 8 18 22-22-18-8 28-8-28-22 18 18-22-28-8 28-8-18-22 22 18Z" fill="#afc4e5" stroke="#d6e5f8" strokeWidth="1" />
      <path d="m60 20 0 40 30-30-22 18ZM60 60l40 0-28 8-12 32ZM60 60l-30 30 18-22-28-8Z" fill="#738dc6" />
      <path d="m60 42 10 18-10 18-10-18Z" fill="#e8eff8" />
      <path d="m60 47 0 26m-7-13h14" stroke="#a0b5d8" strokeWidth=".8" />
      {[[15,75],[29,37],[59,15],[93,39],[106,80],[60,107]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===2?2.4:1.8} fill="#cadcf3" />)}
      <path d="m87 101 4-6 2 8ZM17 20l5 6-7 1" fill="#98afd6" />
    </g>}
    {arc === 10 && <g>
      <path d="m60 19 12 8 15-1 4 15 12 10-6 15 2 16-15 6-10 14-14-4-14 4-10-14-15-6 2-16-6-15 12-10 4-15 15 1Z" fill="#b48249" opacity=".3" stroke="#d4a15c" strokeWidth="1.5" />
      <path d="m38 37-9 17 7 14-6 13 15 4 5 13m32-61 9 17-7 14 6 13-15 4-5 13" stroke="#dca968" strokeWidth="1.5" />
      <path d="M39 46c-4 22 4 42 21 49 17-7 25-27 21-49L60 36Z" fill="#dcae6e" stroke="#ebc793" strokeWidth="1.2" />
      <path d="m34 24 10 10 16-17 16 17 10-10-5 23H39Z" fill="#ad5559" stroke="#e0b16e" strokeWidth="1.6" />
      <path d="M40 41h40m-32-8 3 7m21-7-3 7" stroke="#f4d59f" strokeWidth="1" />
      <path d="m44 58 10 4m22-4-10 4" stroke="#463c35" strokeWidth="2.5" />
      <path d="m45 69 10 1 5 8 5-8 10-1-4 13-11 6-11-6Z" fill="#edd1a0" />
      <path d="m53 70 7 7 7-7Z" fill="#463c35" />
      <path d="M60 77v6m0 0-5-2m5 2 5-2" stroke="#463c35" strokeWidth="1.5" />
      <path d="M20 100h27m26 0h27m-77-5-3 5 3 5m74-10 3 5-3 5" stroke="#bf915b" strokeWidth="1" />
      <path d="m60 7 3 5-3 5-3-5Z" fill="#ecc68a" />
    </g>}
  </svg>;
}

export function ArcBackdrop({ arc }: { arc: number }) {
  return <svg className="arc-backdrop" viewBox="0 0 720 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" fill="none">
    {arc === 7 && <g stroke="currentColor" strokeWidth="1">
      {[510,570,630,690].map((x,i)=><g key={x} transform={`translate(${x} ${i%2*15}) rotate(${i%2?18:-18})`}><path d="M0 230V15M0 48C-45 25-45 70 0 84c45-14 45-59 0-36m0 42c-55-28-55 22 0 45 55-23 55-73 0-45m0 52c-65-30-65 27 0 55 65-28 65-85 0-55" /></g>)}
    </g>}
    {arc === 8 && <g stroke="currentColor">
      <circle cx="622" cy="100" r="82" /><circle cx="622" cy="100" r="62" />
      {Array.from({length:16},(_,i)=><path key={i} d="M622 6V-30m-5 40 5-9 5 9" transform={`rotate(${i*22.5} 622 100)`} />)}
      <path d="m475 200 65-150-20 150m120 0 47-170-17 170" strokeWidth="1.3" />
    </g>}
    {arc === 9 && <g stroke="currentColor">
      <path d="m470 170 40-130 65 56 75-75 65 120-100 35-105-136m65 56 40 80 35-155m-75 75 140 45" />
      {[[470,170],[510,40],[575,96],[650,21],[715,141],[615,176]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3" fill="currentColor" />)}
      <ellipse cx="610" cy="95" rx="121" ry="59" transform="rotate(-24 610 95)" />
    </g>}
    {arc === 10 && <g stroke="currentColor">
      <path d="M500 180V45l30-25 30 25v135m30 0V-5l30-25 30 25v185m30 0V45l30-25 30 25v135M484 180h250" />
      <path d="M508 53h44m46-38h44m46 38h44m-220 9v99m18-99v99m60-136v136m18-136v136m60-99v99m18-99v99" />
    </g>}
  </svg>;
}
