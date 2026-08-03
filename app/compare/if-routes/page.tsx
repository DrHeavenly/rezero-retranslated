import Link from "next/link";
import type { Metadata } from "next";
import {
  ifComparisons,
  IF_ROUTE_META,
  IF_ROUTES_WITH_FAN_TRANSLATION,
  IF_ROUTES_TOTAL,
} from "@/lib/ifComparisons";
import { ComparisonCard } from "@/components/ComparisonCard";
import WipBadge from "@/components/WipBadge";
import IfWipNotice from "@/components/IfWipNotice";

export const metadata: Metadata = {
  title: "IF route comparisons",
  description:
    "The best-known scenes from the Re:Zero IF routes — Pride, Wrath, Greed and Gluttony — set against the existing fan translation and the Japanese source.",
};

export default function CompareIfRoutesPage() {
  // Only render a route that actually has entries, so the page never shows an empty heading.
  const routes = IF_ROUTE_META.map((meta) => ({
    meta,
    items: ifComparisons.filter((c) => c.story === meta.slug),
  })).filter((r) => r.items.length > 0);

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/compare" className="eyebrow tap transition-colors hover:text-stone-300">
          ← Comparisons
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">IF Routes</h1>
          <WipBadge className="translate-y-0.5" />
        </div>
        <p className="mx-auto mt-4 max-w-[62ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          {ifComparisons.length} passages, chosen rather than sampled. The Arc 6 list works through
          the arc systematically; this one goes only to the scenes the fandom actually cites — the
          declaration, the ending, the wall of one repeated word — and each was checked against the
          Japanese before it earned a place here.
        </p>
        <p className="mx-auto mt-3 max-w-[62ch] text-pretty font-sans text-xs leading-relaxed text-stone-600">
          {IF_ROUTES_WITH_FAN_TRANSLATION} of the {IF_ROUTES_TOTAL} routes have an English fan
          translation, and those are the four here. The rest are translated in this project but have
          nothing to set beside them, and a one-sided panel is not a comparison.
        </p>
      </header>

      <div className="mt-8">
        <IfWipNotice />
      </div>

      {/* Jump list: routes are ordered by how much they are actually discussed. */}
      <nav aria-label="Routes" className="mt-10 grid gap-2.5 sm:grid-cols-4">
        {routes.map(({ meta, items }) => (
          <a
            key={meta.slug}
            href={`#${meta.slug}`}
            className="rounded-sm border border-[var(--rule)] px-3 py-2.5 transition-colors hover:border-[var(--rule-strong)]"
          >
            <span className="block font-serif text-[0.875rem] text-stone-200">{meta.label}</span>
            <span className="mt-0.5 block font-sans text-[0.625rem] uppercase tracking-[0.14em] text-stone-600">
              {items.length} {items.length === 1 ? "passage" : "passages"}
            </span>
          </a>
        ))}
      </nav>

      {routes.map(({ meta, items }) => (
        <section
          key={meta.slug}
          id={meta.slug}
          className="mt-16 scroll-mt-[calc(var(--header-h)+1rem)]"
        >
          <h2 className="eyebrow">
            <Link href={`/if/${meta.slug}`} className="transition-colors hover:text-amber-200/80">
              {meta.label}
            </Link>
          </h2>
          <hr className="rule-accent mb-1" />
          <p className="max-w-[68ch] py-4 font-sans text-sm leading-relaxed text-stone-500">
            {meta.basis}
          </p>
          <div className="mt-4 space-y-9">
            {items.map((c) => (
              <ComparisonCard
                key={c.id}
                moment={c.moment}
                contextLabel={
                  c.rawLine ? `${meta.label} — raw line ${c.rawLine}` : meta.label
                }
                contextHref={`/if/${meta.slug}`}
                japanese={c.japanese}
                wct={c.wct}
                wctLabel={meta.translator}
                ours={c.ours}
                note={c.note}
              />
            ))}
          </div>
        </section>
      ))}

      <p className="mt-16 border-t border-[var(--rule)] pt-6 font-sans text-xs leading-relaxed text-stone-600">
        Witch Cult Translations is the long-running fan translation of the Re:Zero web novel. Their
        work is quoted here only in short excerpts, for comparison, and where their version is as
        good as this one the note says so. Which routes they have released was checked against their
        table of contents and progress monitor.
      </p>
    </main>
  );
}
