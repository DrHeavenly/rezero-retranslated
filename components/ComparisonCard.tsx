import Link from "next/link";
import type { Comparison, ComparisonCounts } from "@/lib/comparisons";
import SeverityDialog from "@/components/SeverityDialog";

/**
 * One passage set three ways — the Japanese it comes from, the existing fan
 * translation, and ours — followed by the whole chapter's audit figures.
 *
 * The point of the figures is that the passage above them is not cherry-picked
 * rhetoric: it is one instance of a rate that was counted across the entire
 * chapter, and the reader can go and check it. Nothing here is framed as a
 * verdict on the other translation; the Japanese is quoted so the claim is
 * falsifiable rather than asserted.
 */

export function Panel({
  label,
  text,
  tone,
}: {
  label: string;
  text: string;
  tone: "jp" | "wct" | "ours";
}) {
  const toneClass =
    tone === "ours" ? "border-accent/30 bg-accent/[0.04]" : "border-[var(--rule)] bg-[var(--hover)]";
  const bodyClass =
    tone === "jp"
      ? "font-sans text-[0.875rem] leading-[1.95] text-muted"
      : "font-serif text-[0.9375rem] leading-[1.75] text-ink";

  return (
    <div className={`min-w-0 rounded-sm border px-4 py-3.5 ${toneClass}`}>
      <p className="mb-2 font-sans text-[0.625rem] uppercase tracking-[0.16em] text-faint">
        {label}
      </p>
      <p
        className={`${bodyClass} whitespace-pre-wrap [overflow-wrap:anywhere]`}
        lang={tone === "jp" ? "ja" : "en"}
      >
        {text}
      </p>
    </div>
  );
}

const BAND_TEXT: Record<string, string> = {
  major: "Changes what happens, who does it, or what is revealed.",
  medium: "Alters meaning or evidential force without changing events.",
  minor: "Word choice and nuance; the sense survives.",
  mechanical:
    "Errors in the English itself — agreement, tense sequence, dialogue punctuation, typos. Not divergences from the Japanese.",
};

function Audit({
  counts,
  examples,
  mechanicalExamples,
  chapterLabel,
}: {
  counts: ComparisonCounts;
  examples: Comparison["examples"];
  mechanicalExamples: string[];
  chapterLabel: string;
}) {
  return (
    <div className="mt-6 border-t border-[var(--rule)] pt-5">
      <p className="eyebrow mb-1">Counted across the whole chapter</p>
      <p className="mb-4 font-sans text-xs text-faint">
        Click a figure to see worked examples from that band.
      </p>

      <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
        <SeverityDialog
          n={counts.total}
          label="Divergences"
          tone="total"
          chapterLabel={chapterLabel}
          description="Every place the English departs from the Japanese, at any severity."
          examples={[...examples.major, ...examples.medium, ...examples.minor]}
        />
        <SeverityDialog
          n={counts.major}
          label="Major"
          tone="major"
          chapterLabel={chapterLabel}
          description={BAND_TEXT.major}
          examples={examples.major}
        />
        <SeverityDialog
          n={counts.medium}
          label="Medium"
          tone="medium"
          chapterLabel={chapterLabel}
          description={BAND_TEXT.medium}
          examples={examples.medium}
        />
        <SeverityDialog
          n={counts.minor}
          label="Minor"
          tone="minor"
          chapterLabel={chapterLabel}
          description={BAND_TEXT.minor}
          examples={examples.minor}
        />
        <MechanicalFigure
          n={counts.mechanical}
          examples={mechanicalExamples}
          chapterLabel={chapterLabel}
        />
      </div>
    </div>
  );
}

/** Mechanical errors are English-side, so they show one column, not three. */
function MechanicalFigure({
  n,
  examples,
  chapterLabel,
}: {
  n: number;
  examples: string[];
  chapterLabel: string;
}) {
  return (
    <SeverityDialog
      n={n}
      label="Mechanical"
      tone="mechanical"
      chapterLabel={chapterLabel}
      description={BAND_TEXT.mechanical}
      examples={examples.map((ex) => ({
        japanese: "—",
        wct: ex,
        ours: "—",
        note: "Quoted from the fan translation as printed.",
      }))}
    />
  );
}

export function ComparisonCard({
  moment,
  contextLabel,
  contextHref,
  japanese,
  wct,
  wctLabel,
  ours,
  note,
  counts,
  examples,
  mechanicalExamples = [],
}: {
  moment?: string;
  contextLabel: string;
  contextHref: string;
  japanese: string;
  wct: string;
  wctLabel?: string;
  ours: string;
  note: string;
  counts?: ComparisonCounts;
  examples?: Comparison["examples"];
  mechanicalExamples?: string[];
}) {
  return (
    <article className="min-w-0 border-t border-[var(--rule)] pt-7">
      <header className="mb-4">
        {moment && <p className="mb-1.5 font-serif text-base text-accent/90">{moment}</p>}
        <Link
          href={contextHref}
          className="tap font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-faint transition-colors hover:text-accent/80"
        >
          {contextLabel}
        </Link>
      </header>

      <div className="space-y-3">
        <Panel label="Japanese source" text={japanese} tone="jp" />
        <div className="grid gap-3 md:grid-cols-2">
          <Panel label={wctLabel ?? "Fan translation"} text={wct} tone="wct" />
          <Panel label="This translation" text={ours} tone="ours" />
        </div>
      </div>

      <p className="mt-4 max-w-[72ch] font-sans text-[0.875rem] leading-relaxed text-muted">{note}</p>

      {counts && examples && (
        <Audit
          counts={counts}
          examples={examples}
          mechanicalExamples={mechanicalExamples}
          chapterLabel={contextLabel}
        />
      )}
    </article>
  );
}
