import Link from "next/link";
import type { Metadata } from "next";
import { comparisons, type Comparison } from "@/lib/comparisons";

export const metadata: Metadata = {
  title: "Comparisons",
  description:
    "Side-by-side excerpts of this translation against the Witch Cult Translations version, with the Japanese source and a note on what differs.",
};

const KIND_LABEL: Record<Comparison["kind"], string> = {
  random: "Randomly selected",
  standout: "Notable improvement",
};

const KIND_BLURB: Record<Comparison["kind"], string> = {
  random:
    "Picked by position in the chapter rather than chosen for effect, so the differences here are typical rather than best-case.",
  standout:
    "A passage where the difference is unusually large — a reversed meaning, a dropped clause, or a sentence that does not parse.",
};

function Panel({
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
      ? "font-sans text-[0.9375rem] leading-[1.9] text-stone-400"
      : "font-serif text-[1rem] leading-[1.75] text-stone-200";

  return (
    <div className={`rounded-sm border px-4 py-3.5 ${toneClass}`}>
      <p className="mb-2 font-sans text-[0.625rem] uppercase tracking-[0.16em] text-stone-500">
        {label}
      </p>
      <p className={bodyClass} lang={tone === "jp" ? "ja" : "en"}>
        {text}
      </p>
    </div>
  );
}

function ComparisonCard({ c }: { c: Comparison }) {
  return (
    <article className="border-t border-[var(--rule)] pt-8">
      <header className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <Link
          href={`/arc/06/ch${String(c.chapter).padStart(3, "0")}`}
          className="font-serif text-lg text-stone-100 transition-colors hover:text-amber-200/90"
        >
          Chapter {c.chapter} — {c.chapterTitle}
        </Link>
        <span
          className={`rounded-sm border px-1.5 py-px font-sans text-[0.5625rem] uppercase tracking-[0.14em] ${
            c.kind === "standout"
              ? "border-amber-400/50 bg-amber-400/10 text-amber-300"
              : "border-[var(--rule-strong)] text-stone-500"
          }`}
        >
          {KIND_LABEL[c.kind]}
        </span>
      </header>

      <div className="space-y-3">
        <Panel label="Japanese source" text={c.japanese} tone="jp" />
        <div className="grid gap-3 md:grid-cols-2">
          <Panel label="Witch Cult Translations" text={c.wct} tone="wct" />
          <Panel label="This translation" text={c.ours} tone="ours" />
        </div>
      </div>

      <p className="mt-4 max-w-[68ch] font-sans text-[0.9375rem] leading-relaxed text-stone-400">
        {c.note}
      </p>
    </article>
  );
}

export default function ComparePage() {
  const random = comparisons.filter((c) => c.kind === "random");
  const standout = comparisons.filter((c) => c.kind === "standout");

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow transition-colors hover:text-stone-300">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6 text-center">
        <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">Comparisons</h1>
        <p className="mx-auto mt-4 max-w-[60ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          The same passage in three forms: the Japanese it comes from, the long-standing Witch Cult
          Translations rendering, and this one. Excerpts are short and quoted exactly as each version
          has them.
        </p>
      </header>

      {[
        { key: "random" as const, items: random },
        { key: "standout" as const, items: standout },
      ].map(({ key, items }) =>
        items.length === 0 ? null : (
          <section key={key} className="mt-14">
            <h2 className="eyebrow">{KIND_LABEL[key]}</h2>
            <hr className="rule-accent mb-1" />
            <p className="max-w-[64ch] py-4 font-sans text-sm leading-relaxed text-stone-500">
              {KIND_BLURB[key]}
            </p>
            <div className="mt-4 space-y-10">
              {items.map((c) => (
                <ComparisonCard key={c.id} c={c} />
              ))}
            </div>
          </section>
        ),
      )}

      <p className="mt-16 border-t border-[var(--rule)] pt-6 font-sans text-xs leading-relaxed text-stone-600">
        Witch Cult Translations is the long-running fan translation of the Re:Zero web novel. Its
        work is quoted here only in short excerpts, for comparison. Differences are described as
        concretely as possible; where this version&rsquo;s advantage is small, the note says so.
      </p>
    </main>
  );
}
