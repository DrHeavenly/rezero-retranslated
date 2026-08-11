"use client";

import { useMemo, useState } from "react";

/**
 * The raw's `△▼△▼△▼△` and the English `***` are the same scene break. Kept here rather
 * than in `lib/testRenders.ts` — that module reads the filesystem, so a client component
 * cannot import from it.
 */
function isDivider(block: string): boolean {
  return /^\*\*\*$/.test(block) || /^[△▼\s]+$/.test(block);
}

export interface ComparisonColumnData {
  slug: string;
  model: string;
  effort: string;
  present: boolean;
  misaligned: boolean;
  blocks: string[];
}

interface Props {
  rawBlocks: string[];
  columns: ComparisonColumnData[];
  /** How many variant columns are open on first paint, alongside the Japanese. */
  defaultOpen?: number;
}

const JP_KEY = "__jp__";
const BLIND_LETTERS = "ABCDEFGH";

/**
 * The aligned reader. One CSS grid, one row per paragraph, so every column scrolls
 * together by construction — there is no scroll-syncing code to drift, and a row is
 * the same paragraph everywhere because the structure gate already guaranteed it.
 */
export default function RenderComparison({ rawBlocks, columns, defaultOpen = 2 }: Props) {
  const available = useMemo(() => columns.filter((c) => c.present), [columns]);
  const pending = useMemo(() => columns.filter((c) => !c.present), [columns]);

  const [showJapanese, setShowJapanese] = useState(true);
  const [open, setOpen] = useState<string[]>(() =>
    available.slice(0, defaultOpen).map((c) => c.slug),
  );
  const [blind, setBlind] = useState(false);
  /** Blind order is drawn once per toggle, in an event handler, so SSR stays stable. */
  const [blindOrder, setBlindOrder] = useState<string[]>([]);

  function toggle(slug: string) {
    setOpen((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  function toggleBlind() {
    setBlind((prev) => {
      if (prev) return false;
      const shuffled = [...open];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      setBlindOrder(shuffled);
      return true;
    });
  }

  // In blind mode the drawn order wins; any column opened afterwards is appended.
  const shown = useMemo(() => {
    const byslug = new Map(available.map((c) => [c.slug, c]));
    const order = blind
      ? [...blindOrder.filter((s) => open.includes(s)), ...open.filter((s) => !blindOrder.includes(s))]
      : available.filter((c) => open.includes(c.slug)).map((c) => c.slug);
    return order.map((s) => byslug.get(s)!).filter(Boolean);
  }, [available, open, blind, blindOrder]);

  const columnCount = (showJapanese ? 1 : 0) + shown.length;
  const template = `3rem repeat(${Math.max(columnCount, 1)}, minmax(19rem, 1fr))`;

  return (
    <div className="mt-8">
      {/* ---- Controls ---------------------------------------------------- */}
      <div className="plate flex flex-wrap items-center gap-x-2 gap-y-2 px-4 py-3">
        <span className="eyebrow mr-1">Columns</span>
        <Chip active={showJapanese} onClick={() => setShowJapanese((v) => !v)}>
          Japanese
        </Chip>
        {available.map((c) => (
          <Chip key={c.slug} active={open.includes(c.slug)} onClick={() => toggle(c.slug)}>
            {c.model} · {c.effort}
          </Chip>
        ))}
        {pending.map((c) => (
          <span
            key={c.slug}
            title="No file on disk yet"
            className="cursor-not-allowed border border-dashed border-[var(--rule)] px-2.5 py-1 font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-ghost"
          >
            {c.model} · {c.effort} — pending
          </span>
        ))}
        <span className="ml-auto flex items-center gap-2">
          <Chip active={blind} onClick={toggleBlind}>
            Blind
          </Chip>
        </span>
      </div>
      {blind && (
        <p className="mt-2 font-sans text-xs leading-relaxed text-faint">
          Labels are hidden and the open columns have been reshuffled. Turn Blind off to see
          which is which; the order is redrawn every time it is turned back on.
        </p>
      )}

      {/* ---- Aligned rows ------------------------------------------------
          The pane scrolls on both axes rather than the page. It has to: an
          `overflow-x` wrapper is a scroll container on both axes whatever the
          `overflow-y` value, so it — not the viewport — is what the header row
          sticks to. Left as page-scrolled, that offset the header downwards by
          the site header's height and dropped it on top of row 1. */}
      <div className="mt-4 max-h-[calc(100dvh-7rem)] overflow-auto border border-[var(--rule)]">
        <div style={{ minWidth: `${columnCount * 19 + 3}rem` }}>
          {/* Header row, pinned to the top of the pane. */}
          <div
            className="sticky top-0 z-20 grid border-b border-[var(--rule-strong)] bg-[var(--raised)]"
            style={{ gridTemplateColumns: template }}
          >
            <div className="px-2 py-3" />
            {showJapanese && <ColumnHead label="Japanese" sub="Source" />}
            {shown.map((c, i) => (
              <ColumnHead
                key={c.slug}
                label={blind ? `Version ${BLIND_LETTERS[i]}` : c.model}
                sub={blind ? "hidden" : `${c.effort} effort`}
                warn={c.misaligned ? "does not align with the raw" : undefined}
              />
            ))}
          </div>

          {columnCount === 0 && (
            <p className="px-4 py-10 text-center font-sans text-sm text-faint">
              No columns selected.
            </p>
          )}

          {columnCount > 0 &&
            rawBlocks.map((jp, i) => {
              const cells = shown.map((c) => c.blocks[i] ?? "");
              const divider = isDivider(jp) || cells.some((t) => isDivider(t));
              return (
                <div
                  key={i}
                  id={`p${i + 1}`}
                  className="grid scroll-mt-14 border-t border-[var(--rule)] hover:bg-[var(--hover)]"
                  style={{ gridTemplateColumns: template }}
                >
                  <a
                    href={`#p${i + 1}`}
                    className="px-2 py-3 text-right font-sans text-[0.625rem] leading-relaxed tabular-nums text-ghost transition-colors hover:text-accent"
                  >
                    {i + 1}
                  </a>
                  {showJapanese && <Cell text={jp} japanese divider={divider} />}
                  {cells.map((t, k) => (
                    <Cell key={k} text={t} divider={divider} />
                  ))}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`border px-2.5 py-1 font-sans text-[0.6875rem] uppercase tracking-[0.12em] transition-colors ${
        active
          ? "border-[var(--rule-strong)] bg-[var(--hover)] text-ink"
          : "border-[var(--rule)] text-faint hover:text-body"
      }`}
    >
      {children}
    </button>
  );
}

function ColumnHead({ label, sub, warn }: { label: string; sub: string; warn?: string }) {
  return (
    <div className="border-l border-[var(--rule)] px-4 py-3">
      <p className="font-serif text-sm text-ink">{label}</p>
      <p className="mt-0.5 font-sans text-[0.625rem] uppercase tracking-[0.12em] text-faint">
        {sub}
      </p>
      {warn && <p className="mt-0.5 font-sans text-[0.625rem] text-crimson">{warn}</p>}
    </div>
  );
}

function Cell({
  text,
  japanese,
  divider,
}: {
  text: string;
  japanese?: boolean;
  divider?: boolean;
}) {
  if (divider) {
    return (
      <div className="border-l border-[var(--rule)] px-4 py-4">
        <hr className="rule-center" />
      </div>
    );
  }
  return (
    <div
      lang={japanese ? "ja" : "en"}
      className={`border-l border-[var(--rule)] px-4 py-3 font-serif text-[0.9375rem] leading-relaxed ${
        japanese ? "text-muted" : "text-body"
      }`}
    >
      {text || <span className="text-ghost">—</span>}
    </div>
  );
}
