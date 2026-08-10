import Link from "next/link";
import type { Metadata } from "next";
import { comparisons, auditTotals, FAN_TRANSLATION_LABEL } from "@/lib/comparisons";
import { ComparisonCard } from "@/components/ComparisonCard";

export const metadata: Metadata = {
  title: "Comparisons",
  description:
    "Five Arc 7 chapters audited line by line against the Japanese, set beside the existing English fan translation, with the divergence counts for each chapter.",
};

export default function ComparePage() {
  const totals = auditTotals();

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow tap transition-colors hover:text-body">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6">
        <p className="eyebrow">Accuracy</p>
        <h1 className="mt-3 max-w-[24ch] font-serif text-3xl leading-tight text-ink sm:text-4xl">
          What changes when a translation is checked against the Japanese
        </h1>
        <p className="mt-5 max-w-[62ch] font-sans text-sm leading-relaxed text-muted">
          Five Arc 7 chapters were read end to end in three versions — the Japanese raw, the
          existing English fan translation by {FAN_TRANSLATION_LABEL}, and ours — and every place
          the English departs from the Japanese was recorded and graded. Each chapter below shows
          one passage in all three, then that chapter&rsquo;s full figures.
        </p>
        <p className="mt-4 max-w-[62ch] font-sans text-sm leading-relaxed text-faint">
          The Japanese is quoted alongside so that nothing here has to be taken on trust. This is a
          record of what differs, not a verdict on the people who made the other version: it was
          produced at speed, years ago, by volunteers, and it is the reason most English readers
          have read this arc at all.
        </p>
      </header>

      {/* Summary strip: the whole audit in one line of figures. */}
      <section
        aria-label="Totals across the audited chapters"
        className="plate mt-10 px-5 py-6 sm:px-7"
      >
        <p className="eyebrow mb-5">Across {totals.chapters} audited chapters</p>
        <div className="grid grid-cols-3 gap-5 sm:grid-cols-5">
          <div>
            <p className="font-serif text-3xl leading-none tabular-nums text-accent">
              {totals.total}
            </p>
            <p className="mt-2 font-sans text-[0.625rem] uppercase tracking-[0.14em] text-faint">
              Divergences
            </p>
          </div>
          {(
            [
              ["Major", totals.major, "text-crimson"],
              ["Medium", totals.medium, "text-ember"],
              ["Minor", totals.minor, "text-verdigris"],
              ["Mechanical", totals.mechanical, "text-rose"],
            ] as const
          ).map(([label, n, tone]) => (
            <div key={label}>
              <p className={`font-serif text-3xl leading-none tabular-nums ${tone}`}>{n}</p>
              <p className="mt-2 font-sans text-[0.625rem] uppercase tracking-[0.14em] text-faint">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 space-y-14">
        {comparisons.map((c) => (
          <ComparisonCard
            key={c.id}
            moment={c.moment}
            contextLabel={`Arc 7, Chapter ${c.chapter} — ${c.chapterTitle}`}
            contextHref={`/arc/07/${c.chapterSlug}`}
            japanese={c.japanese}
            wct={c.wct}
            wctLabel={FAN_TRANSLATION_LABEL}
            ours={c.ours}
            note={c.note}
            counts={c.counts}
            examples={c.examples}
            mechanicalExamples={c.mechanicalExamples}
          />
        ))}
      </div>

      <section className="mt-16 border-t border-[var(--rule)] pt-8">
        <h2 className="eyebrow">How the counts were made</h2>
        <p className="mt-4 max-w-[62ch] font-sans text-sm leading-relaxed text-muted">
          Each chapter was compared sentence by sentence against the Japanese raw, in full rather
          than sampled. A divergence is any place the English states something the Japanese does
          not, omits something it does, or changes who acts, what is known, or how certain it is.
          Grading is by consequence, not by size: a single wrong particle that moves an action from
          one character to another counts as major, while an imprecise adjective counts as minor.
        </p>
        <p className="mt-4 max-w-[62ch] font-sans text-sm leading-relaxed text-muted">
          Mechanical errors are counted separately and are not divergences from the Japanese — they
          are errors in the English itself, and they are listed apart because they say nothing about
          how the source was read.
        </p>
      </section>
    </main>
  );
}
