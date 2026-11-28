/**
 * Shared pieces for the Open Graph images (`app/opengraph-image.tsx` and `app/arc/[arc]/opengraph-image.tsx`): the
 * fonts, fetched from Google Fonts at build time and subset to the text drawn,
 * and the manuscript-paper title grid redrawn for Satori (flexbox only, no
 * color-mix), matching `components/Genko.tsx`.
 */

export const OG_SIZE = { width: 1200, height: 630 };

type Font = { name: string; data: ArrayBuffer; weight: 400 | 500 | 600; style: "normal" };

async function googleFont(family: string, weight: 400 | 500 | 600, text: string): Promise<Font | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    return { name: family, data: await (await fetch(src)).arrayBuffer(), weight, style: "normal" };
  } catch {
    // Offline builds still produce an image, in Satori's fallback face.
    return null;
  }
}

/** Literata for the English, Shippori Mincho for the Japanese, each subset to `latin` and `ja`. */
export async function ogFonts(latin: string, ja: string): Promise<Font[]> {
  const fonts = await Promise.all([
    googleFont("Literata", 400, latin),
    googleFont("Literata", 600, latin),
    ja ? googleFont("Shippori Mincho", 600, ja) : null,
  ]);
  return fonts.filter((f): f is Font => f !== null);
}

/** "#e8836f" at `alpha`, as rgba(). */
export function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

const TURNED = new Set(["ー", "〜", "～", "…", "―", "─", "「", "」", "『", "』", "（", "）", "(", ")"]);
const LATIN = /^[A-Za-z0-9:：!?]+$/;

export function OgGenko({ text, rows, cell, ink, line }: { text: string; rows: number; cell: number; ink: string; line: string }) {
  const all = text.match(/[A-Za-z0-9:：!?]+|./gu) ?? [];
  // Balanced like components/Genko.tsx: `rows` is a maximum.
  const perColumn = Math.ceil(all.length / Math.ceil(all.length / Math.max(1, rows)));
  const columns: string[][] = [];
  for (let i = 0; i < all.length; i += perColumn) columns.push(all.slice(i, i + perColumn));
  return (
    <div style={{ display: "flex", flexDirection: "row-reverse", gap: cell * 0.2, padding: cell * 0.2, border: `2px solid ${line}` }}>
      {columns.map((column, c) => (
        <div key={c} style={{ display: "flex", flexDirection: "column", border: `1.5px solid ${line}` }}>
          {column.map((ch, r) => (
            <div key={r} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: cell, height: cell, borderTop: r ? `1.5px solid ${line}` : "none" }}>
              <span
                style={{
                  fontFamily: LATIN.test(ch) ? "Literata" : "Shippori Mincho",
                  fontWeight: 600,
                  fontSize: cell * (LATIN.test(ch) ? 0.4 : 0.6),
                  color: ink,
                  ...(TURNED.has(ch) ? { transform: "rotate(90deg)" } : {}),
                }}
              >
                {ch}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function OgWordmark({ color, seal }: { color: string; seal: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, border: `2px solid ${seal}`, color: seal, fontFamily: "Shippori Mincho", fontSize: 28 }}>訳</div>
      <div style={{ display: "flex", fontFamily: "Literata", fontSize: 28, color }}>Re:Zero Re:Translated</div>
    </div>
  );
}
