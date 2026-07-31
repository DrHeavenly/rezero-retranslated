import Link from "next/link";
import type { Metadata } from "next";
import { comparisons, sourceFor, type Comparison, type ComparisonKind } from "@/lib/comparisons";

export const metadata: Metadata = {
  title: "Comparisons",
  description:
    "Over a hundred passages from Arc 6 set against the existing fan translation, with the Japanese source and a note on what differs.",
};

const SECTIONS: {
  kind: ComparisonKind;
  slug: string;
  label: string;
  blurb: string;
}[] = [
  {
    kind: "significant",
    slug: "significant",
    label: "Moments that matter",
    blurb:
      "The scenes from this arc that readers remember and return to — the emotional peaks, the reveals, the farewells. Where the existing translation held up as well as ours, the scene was left off this list rather than argued over.",
  },
  {
    kind: "notable",
    slug: "notable",
    label: "Notable improvements",
    blurb:
      "Passages where the difference is large and has a name: a reversed meaning, a dropped clause, a flattened voice, a sentence that does not parse.",
  },
  {
    kind: "random",
    slug: "random",
    label: "Randomly selected",
    blurb:
      "Chosen by position in the chapter rather than picked for effect, so these show what the typical difference looks like. Several notes point out where the other translation is closer than ours.",
  },
];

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
      ? "font-sans text-[0.875rem] leading-[1.95] text-stone-400"
      : "font-serif text-[0.9375rem] leading-[1.75] text-stone-200";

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
    <article className="border-t border-[var(--rule)] pt-7">
      <header className="mb-4">
        {c.moment && (
          <p className="mb-1.5 font-serif text-base text-amber-200/90">{c.moment}</p>
        )}
        <Link
          href={`/arc/06/ch${String(c.chapter).padStart(3, "0")}`}
          className="font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-500 transition-colors hover:text-amber-200/80"
        >
          Chapter {c.chapter} — {c.chapterTitle}
        </Link>
      </header>

      <div className="space-y-3">
        <Panel label="Japanese source" text={c.japanese} tone="jp" />
        <div className="grid gap-3 md:grid-cols-2">
          <Panel label={sourceFor(c.chapter)} text={c.wct} tone="wct" />
          <Panel label="This translation" text={c.ours} tone="ours" />
        </div>
      </div>

      <p className="mt-4 max-w-[72ch] font-sans text-[0.875rem] leading-relaxed text-stone-400">
        {c.note}
      </p>
    </article>
  );
}

export default function ComparePage() {
  const counts = Object.fromEntries(
    SECTIONS.map((s) => [s.kind, comparisons.filter((c) => c.kind === s.kind).length]),
  ) as Record<ComparisonKind, number>;

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow transition-colors hover:text-stone-300">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6 text-center">
        <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">Comparisons</h1>
        <p className="mx-auto mt-4 max-w-[62ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          {comparisons.length} passages in three forms: the Japanese they come from, the existing
          fan translation, and this one. Excerpts are short and quoted exactly as each version has
          them — neither side is tidied up.
        </p>
        <p className="mx-auto mt-3 max-w-[62ch] text-pretty font-sans text-xs leading-relaxed text-stone-600">
          These cover Arc 6 only, because Arc 6 is the only arc translated so far. More will follow
          as other arcs are finished.
        </p>
      </header>

      {/* Point readers at the scenes they actually came for. */}
      <nav aria-label="Sections" className="mt-10 grid gap-3 sm:grid-cols-3">
        {SECTIONS.map((s) => (
          <a
            key={s.slug}
            href={`#${s.slug}`}
            className={`rounded-sm border px-4 py-3 transition-colors ${
              s.kind === "significant"
                ? "border-amber-400/40 bg-amber-400/[0.06] hover:border-amber-400/70"
                : "border-[var(--rule)] hover:border-[var(--rule-strong)]"
            }`}
          >
            <span
              className={`block font-serif text-[0.9375rem] ${
                s.kind === "significant" ? "text-amber-200/90" : "text-stone-200"
              }`}
            >
              {s.label}
            </span>
            <span className="mt-0.5 block font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-600">
              {counts[s.kind]} passages
            </span>
          </a>
        ))}
      </nav>

      {SECTIONS.map(({ kind, slug, label, blurb }) => {
        const items = comparisons.filter((c) => c.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={slug} id={slug} className="mt-16 scroll-mt-[calc(var(--header-h)+1rem)]">
            <h2 className="eyebrow">{label}</h2>
            <hr className="rule-accent mb-1" />
            <p className="max-w-[68ch] py-4 font-sans text-sm leading-relaxed text-stone-500">
              {blurb}
            </p>
            <div className="mt-4 space-y-9">
              {items.map((c) => (
                <ComparisonCard key={c.id} c={c} />
              ))}
            </div>
          </section>
        );
      })}

      <p className="mt-16 border-t border-[var(--rule)] pt-6 font-sans text-xs leading-relaxed text-stone-600">
        Witch Cult Translations is the long-running fan translation of the Re:Zero web novel; a few
        Arc 6 chapters were handled by Translation Chicken and Eminent Translations, and each excerpt
        is labelled with its translator. Their work is quoted here only in short excerpts, for
        comparison. Differences are described as concretely as possible, and where this
        version&rsquo;s advantage is small or absent, the note says so.
      </p>
    </main>
  );
}
