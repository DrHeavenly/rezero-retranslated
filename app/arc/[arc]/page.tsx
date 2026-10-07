import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArcs, getArcBySlug } from "@/lib/chapters";
import ArcBanner from "@/components/art/ArcBanner";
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
      style={{ "--section-accent": accent } as React.CSSProperties}
    >
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow tap transition-colors hover:text-body">
          ← Library
        </Link>
      </nav>

      {/* Arc plate. The arc's colour is carried by the device standing on it,
          and by nothing else here — the label beside it is set in the same
          grey every other label on the site uses. */}
      <header className="pt-8">
        <ArcBanner arc={arc.arc}>
          <p className="eyebrow">{arc.shortTitle}</p>
          <h1 className="mt-1.5 font-serif text-2xl leading-tight text-ink sm:text-4xl">
            {arc.name ?? arc.shortTitle}
          </h1>
        </ArcBanner>
      </header>

      {arc.entries.length ? <ul className="mt-10">
        {arc.entries.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={`/arc/${arc.arcSlug}/${entry.slug}`}
              className="row flex items-baseline gap-4 py-3.5 pl-4 pr-1 sm:gap-5 sm:pl-5"
            >
              <span className="w-24 shrink-0 whitespace-nowrap font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-ghost">
                {entry.kindLabel}
              </span>
              <span className="min-w-0 flex-1 font-serif text-ink">{entry.title}</span>
            </Link>
          </li>
        ))}
      </ul> : <p className="arc-empty arc-page-empty"><span aria-hidden="true">—</span>No chapters translated in this arc yet.</p>}

      <div className="mt-14 flex items-center justify-between gap-4 border-t border-[var(--rule)] pt-6 font-sans text-sm">
        {prevArc ? (
          <Link
            href={`/arc/${prevArc.arcSlug}`}
            className="tap text-faint transition-colors hover:text-ink"
          >
            ← {prevArc.shortTitle}
          </Link>
        ) : (
          <span />
        )}
        {nextArc ? (
          <Link
            href={`/arc/${nextArc.arcSlug}`}
            className="tap text-faint transition-colors hover:text-ink"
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
