import Link from "next/link";

/**
 * The three-panel comparison block shared by /compare, /compare/arc-6 and /compare/if-routes.
 *
 * All three show the same thing — Japanese source, the existing fan translation, ours. They differ
 * only in what a card links back to (a numbered chapter vs. an IF route) and in which translator
 * is credited, since a few Arc 6 chapters were handled by other groups.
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
    tone === "ours"
      ? "border-amber-400/30 bg-amber-400/[0.04]"
      : "border-[var(--rule)] bg-white/[0.015]";
  const bodyClass =
    tone === "jp"
      ? "font-sans text-[0.875rem] leading-[1.95] text-stone-400"
      : "font-serif text-[0.9375rem] leading-[1.75] text-stone-200";

  return (
    <div className={`min-w-0 rounded-sm border px-4 py-3.5 ${toneClass}`}>
      <p className="mb-2 font-sans text-[0.625rem] uppercase tracking-[0.16em] text-stone-500">
        {label}
      </p>
      <p className={`${bodyClass} whitespace-pre-wrap [overflow-wrap:anywhere]`} lang={tone === "jp" ? "ja" : "en"}>
        {text}
      </p>
    </div>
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
}: {
  moment?: string;
  contextLabel: string;
  contextHref: string;
  japanese: string;
  wct: string;
  wctLabel?: string;
  ours: string;
  note: string;
}) {
  return (
    <article className="min-w-0 border-t border-[var(--rule)] pt-7">
      <header className="mb-4">
        {moment && <p className="mb-1.5 font-serif text-base text-amber-200/90">{moment}</p>}
        <Link
          href={contextHref}
          className="tap font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-500 transition-colors hover:text-amber-200/80"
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

      <p className="mt-4 max-w-[72ch] font-sans text-[0.875rem] leading-relaxed text-stone-400">
        {note}
      </p>
    </article>
  );
}
