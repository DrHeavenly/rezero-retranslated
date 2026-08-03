import Link from "next/link";
import type { Metadata } from "next";
import { comparisons } from "@/lib/comparisons";
import { ifComparisons, IF_ROUTES_WITH_FAN_TRANSLATION } from "@/lib/ifComparisons";
import { resolveFeatured } from "@/lib/featuredComparisons";
import { ComparisonCard } from "@/components/ComparisonCard";
import WipBadge from "@/components/WipBadge";

export const metadata: Metadata = {
  title: "Comparisons",
  description:
    "Five passages set against the existing fan translation and the Japanese they come from — and the full sets they were drawn from, covering Arc 6 and the IF routes.",
};

const MORE = [
  {
    href: "/compare/arc-6",
    label: "Arc 6",
    wip: false,
    count: comparisons.length,
    blurb:
      "The arc translated end to end, sampled three ways: the scenes readers return to, the passages where the difference has a name, and a set chosen by position rather than picked for effect.",
  },
  {
    href: "/compare/if-routes",
    label: "IF Routes",
    wip: true,
    count: ifComparisons.length,
    blurb:
      "The alternate-timeline side stories, narrowed to the moments the fandom actually cites — the declaration, the ending, the wall of one repeated word. Four of the eight routes have an English fan translation, and those are the ones here.",
  },
];

export default function ComparePage() {
  const featured = resolveFeatured();

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow tap transition-colors hover:text-stone-300">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6 text-center">
        <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">Comparisons</h1>
        <p className="mx-auto mt-4 max-w-[62ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          Passages in three forms: the Japanese they come from, the existing fan translation, and
          this one. Excerpts are short and quoted exactly as each version has them — neither side is
          tidied up, and where this version&rsquo;s advantage is small or absent, the note says so.
        </p>
      </header>

      <section className="mt-14">
        <h2 className="eyebrow">Five passages</h2>
        <hr className="rule-accent mb-1" />
        <p className="max-w-[68ch] py-4 font-sans text-sm leading-relaxed text-stone-500">
          A sentence, a second sentence, two lines of dialogue, a paragraph.
        </p>

        <div className="mt-6 space-y-10">
          {featured.map((f) => (
            <ComparisonCard
              key={f.id}
              moment={f.moment}
              contextLabel={f.contextLabel}
              contextHref={f.contextHref}
              japanese={f.japanese}
              wct={f.wct}
              wctLabel={f.wctLabel}
              ours={f.ours}
              note={f.note}
            />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="eyebrow">More examples</h2>
        <hr className="rule-accent mb-1" />
        <p className="max-w-[68ch] py-4 font-sans text-sm leading-relaxed text-stone-500">
          The full sets those five came from.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {MORE.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="flex flex-col rounded-sm border border-[var(--rule)] px-5 py-5 transition-colors hover:border-amber-400/50"
            >
              <span className="flex items-center gap-2 font-serif text-xl text-stone-100">
                {s.label}
                {s.wip && <WipBadge />}
              </span>
              <span className="mt-1 font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-600">
                {s.count} passages
              </span>
              <span className="mt-3 font-sans text-[0.8125rem] leading-relaxed text-stone-400">
                {s.blurb}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-16 border-t border-[var(--rule)] pt-6 font-sans text-xs leading-relaxed text-stone-600">
        Witch Cult Translations is the long-running fan translation of the Re:Zero web novel; some
        chapters and routes were handled by other groups, and each excerpt is labelled with its
        translator. Their work is quoted here only in short excerpts, for comparison. Of the eight IF
        routes, {IF_ROUTES_WITH_FAN_TRANSLATION} have an English fan translation to compare against.
      </p>
    </main>
  );
}
