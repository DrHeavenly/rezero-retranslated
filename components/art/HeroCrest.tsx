import { polar, polygonPoints, ArcSigil } from "@/components/art/Sigil";

/**
 * The library's frontispiece: the edition's star at the centre of slowly
 * turning rings, with each arc's device set on the outer orbit. Original
 * geometry throughout; purely decorative.
 */
export default function HeroCrest({ arcs }: { arcs: number[] }) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = i * 5;
    const long = i % 6 === 0;
    const [x1, y1] = polar(200, 200, 176, a);
    const [x2, y2] = polar(200, 200, long ? 188 : 182, a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={long ? 1.2 : .6} opacity={long ? .55 : .35} />;
  });
  const orbit = arcs.slice(0, 4);

  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeLinecap="round">
        <g className="crest-ring">
          <circle cx="200" cy="200" r="194" strokeWidth=".6" opacity=".25" />
          {ticks}
        </g>
        <g className="crest-ring reverse">
          <circle cx="200" cy="200" r="150" strokeWidth=".8" opacity=".35" strokeDasharray="2 6" />
          <polygon points={polygonPoints(200, 200, 132, 4, 0)} strokeWidth=".7" opacity=".3" />
          <polygon points={polygonPoints(200, 200, 132, 4, 45)} strokeWidth=".7" opacity=".3" />
        </g>
        <circle cx="200" cy="200" r="104" strokeWidth="1" opacity=".45" />
        <circle cx="200" cy="200" r="96" strokeWidth=".5" opacity=".3" />
        <path d="M200 92 Q212 188 308 200 Q212 212 200 308 Q188 212 92 200 Q188 188 200 92Z" fill="currentColor" stroke="none" opacity=".92" />
        <path d="M200 140 Q205 195 260 200 Q205 205 200 260 Q195 205 140 200 Q195 195 200 140Z" fill="var(--paper)" stroke="none" opacity=".5" />
        <circle cx="200" cy="200" r="7" fill="var(--paper)" stroke="none" />
        {[45, 135, 225, 315].map((a) => {
          const [x, y] = polar(200, 200, 132, a);
          return <circle key={a} cx={x} cy={y} r="3.2" fill="currentColor" stroke="none" opacity=".75" />;
        })}
      </svg>
      {orbit.map((arc, i) => {
        const [x, y] = polar(50, 50, 41, 22 + i * 90);
        return (
          <span key={arc} className="crest-orbit" style={{ left: `${x - 9}%`, top: `${y - 9}%` }}>
            <ArcSigil arc={arc} size={64} />
          </span>
        );
      })}
    </div>
  );
}
