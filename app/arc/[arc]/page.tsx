import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArcs, getArcBySlug } from "@/lib/chapters";
import { ArcSigil } from "@/components/art/Sigil";
import ArtCredit from "@/components/ArtCredit";
import { arcAccent } from "@/lib/palette";

export function generateStaticParams() {
  return getArcs().map((arc) => ({ arc: arc.arcSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ arc: string }>;
}): Promise<Metadata> {
  const { arc: arcParam } = await params;
  const arc = getArcBySlug(arcParam);
  return { title: arc ? arc.title : "Arc" };
}

export default async function ArcPage({ params }: { params: Promise<{ arc: string }> }) {
  const { arc: arcParam } = await params;
  const arc = getArcBySlug(arcParam);
  if (!arc) notFound();

  const arcs = getArcs();
  const idx = arcs.findIndex((a) => a.arcSlug === arc.arcSlug);
  const prevArc = idx > 0 ? arcs[idx - 1] : undefined;
  const nextArc = idx < arcs.length - 1 ? arcs[idx + 1] : undefined;
  const accent = arcAccent(arc.arc);

  return (
    <main
      className="mx-auto max-w-3xl px-5 pb-20 sm:px-6"
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow tap transition-colors hover:text-stone-300">
          ← Library
        </Link>
      </nav>

      {/* Arc plate: the arc's own seal above its name. */}
      <header className="pb-6 pt-8 text-center">
        <ArcSigil
          arc={arc.arc}
          size={84}
          className="mx-auto opacity-70"
          label={`${arc.title} sigil`}
        />
        <p className="eyebrow mt-6" style={{ color: accent, opacity: 0.85 }}>
          {arc.shortTitle}
        </p>
        <h1 className="mt-2 font-serif text-3xl text-stone-100 sm:text-4xl">
          {arc.name ?? arc.shortTitle}
        </h1>
        <p className="mt-4 font-sans text-sm text-stone-500">
          {arc.chapterCount} {arc.chapterCount === 1 ? "entry" : "entries"} published so far.
        </p>
        <ArtCredit artKey="arc-sigil" className="mt-8" />
        {arc.arc === 6 && (
          <p className="mx-auto mt-6 max-w-md rounded-md border border-[var(--rule)] px-4 py-3 font-sans text-xs leading-relaxed text-stone-500">
            This arc was translated under this project&apos;s legacy system; it will be
            re-translated under the current translate–revise system in the future.
          </p>
        )}
      </header>

      <ul className="mt-10">
        {arc.entries.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={`/arc/${arc.arcSlug}/${entry.slug}`}
              className="row flex items-baseline gap-4 py-3.5 pl-4 pr-1 sm:gap-5 sm:pl-5"
            >
              <span className="w-24 shrink-0 whitespace-nowrap font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-600">
                {entry.kindLabel}
              </span>
              <span className="min-w-0 flex-1 font-serif text-stone-200">{entry.title}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex items-center justify-between gap-4 border-t border-[var(--rule)] pt-6 font-sans text-sm">
        {prevArc ? (
          <Link
            href={`/arc/${prevArc.arcSlug}`}
            className="tap text-stone-500 transition-colors hover:text-stone-200"
          >
            ← {prevArc.shortTitle}
          </Link>
        ) : (
          <span />
        )}
        {nextArc ? (
          <Link
            href={`/arc/${nextArc.arcSlug}`}
            className="tap text-stone-500 transition-colors hover:text-stone-200"
          >
            {nextArc.shortTitle} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
}
