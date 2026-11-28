import type { CSSProperties } from "react";

/**
 * Japanese set vertically on manuscript paper (原稿用紙): one character to a
 * square, columns running right to left. It is the site's one decorative
 * device, and it only ever carries real text from the source — the novel's
 * title, an arc's title, a chapter's title.
 *
 * Runs of Latin letters ("Re:") sit sideways-upright in a single square, the
 * way vertical Japanese sets them (縦中横). Long-vowel bars, dashes and
 * brackets turn to follow the column.
 */

const TURNED = new Set(["ー", "〜", "～", "…", "―", "─", "「", "」", "『", "』", "（", "）", "(", ")"]);

function cells(text: string): string[] {
  const out: string[] = [];
  for (const run of text.match(/[A-Za-z0-9:：!?]+|./gu) ?? []) out.push(run);
  return out;
}

export default function Genko({
  text,
  rows,
  cell = 56,
  ink = false,
  label,
  className = "",
  style,
}: {
  text: string;
  /** Most squares per column; columns are balanced to fit. Defaults to one column. */
  rows?: number;
  /** Square size in px. */
  cell?: number;
  /** Write the characters in, one square at a time, on first paint. */
  ink?: boolean;
  /** Accessible reading of the text; omit when the same words sit nearby. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  // Manuscript squares suit Japanese text; Latin-only source titles stay horizontal.
  if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text)) return null;

  const all = cells(text);
  // `rows` is the most squares a column may hold. Columns are balanced so the
  // paper fits the text: at most one blank square per extra column.
  const columnCount = Math.ceil(all.length / Math.max(1, rows ?? all.length));
  const perColumn = Math.ceil(all.length / columnCount);
  const columns: string[][] = [];
  for (let i = 0; i < all.length; i += perColumn) columns.push(all.slice(i, i + perColumn));
  // Pad the last column so the paper stays a rectangle.
  const last = columns[columns.length - 1];
  while (last && last.length < perColumn) last.push("");

  let index = 0;
  return (
    <div
      className={`genko${ink ? " genko-ink" : ""} ${className}`}
      style={{ "--cell": `${cell}px`, ...style } as CSSProperties}
      lang="ja"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {columns.map((column, c) => (
        <div className="genko-col" key={c}>
          {column.map((ch, r) => {
            const i = index++;
            const latin = /^[A-Za-z0-9:：!?]+$/.test(ch);
            const cls = latin ? "genko-char tcy" : TURNED.has(ch) ? "genko-char turn" : "genko-char";
            return (
              <span className="genko-cell" key={r}>
                {ch && <span className={cls} style={{ "--i": i } as CSSProperties}>{ch}</span>}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
