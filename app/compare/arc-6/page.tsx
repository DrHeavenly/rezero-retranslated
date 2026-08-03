import Link from "next/link";
import type { Metadata } from "next";
import { comparisons, sourceFor, type ComparisonKind } from "@/lib/comparisons";
import { ComparisonCard } from "@/components/ComparisonCard";

export const metadata: Metadata = {
  title: "Arc 6 comparisons",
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

export default function CompareArc6Page() {
  const counts = Object.fromEntries(
    SECTIONS.map((s) => [s.kind, comparisons.filter((c) => c.kind === s.kind).length]),
  ) as Record<ComparisonKind, number>;

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/compare" className="eyebrow tap transition-colors hover:text-stone-300">
          ← Comparisons
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6 text-center">
        <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">Arc 6</h1>
        <p className="mx-auto mt-4 max-w-[62ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          {comparisons.length} passages in three forms: the Japanese they come from, the existing
          fan translation, and this one. Excerpts are short and quoted exactly as each version has
          them — neither side is tidied up.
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
                <ComparisonCard
                  key={c.id}
                  moment={c.moment}
                  contextLabel={`Chapter ${c.chapter} — ${c.chapterTitle}`}
                  contextHref={`/arc/06/ch${String(c.chapter).padStart(3, "0")}`}
                  japanese={c.japanese}
                  wct={c.wct}
                  wctLabel={sourceFor(c.chapter)}
                  ours={c.ours}
                  note={c.note}
                />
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
