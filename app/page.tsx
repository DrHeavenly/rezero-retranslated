import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";
import { TranslationNotice } from "@/components/TranslationNotice";

export default function LibraryPage() {
  const arcs = getArcs();
  const ifStories = getIfStories();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="mb-2 font-serif text-3xl text-stone-100">Re:Zero − Starting Life in Another World</h1>
      <p className="mb-6 text-sm text-stone-500">
        A new English translation of the web novel, rendered from the Japanese to read like a novel.
      </p>

      <TranslationNotice />

      {ifStories.length > 0 && (
        <Link
          href="/if"
          className="mb-10 flex items-center justify-between rounded-lg border border-amber-500/20 bg-amber-500/[0.04] px-5 py-4 transition hover:border-amber-500/40 hover:bg-amber-500/[0.08]"
        >
          <span className="font-serif text-lg text-stone-100">IF Stories</span>
          <span className="font-sans text-sm text-stone-500">
            {ifStories.length} {ifStories.length === 1 ? "story" : "stories"} · alternate routes →
          </span>
        </Link>
      )}

      <h2 className="mb-4 font-sans text-xs uppercase tracking-wide text-stone-500">Main Story</h2>

      {arcs.length === 0 ? (
        <p className="rounded-lg border border-white/10 bg-white/[0.03] px-5 py-6 text-stone-400">
          No chapters found yet. Drop <code className="text-stone-300">*_final.md</code> files anywhere in
          this repo (flat or under an <code className="text-stone-300">arcNN/</code> folder) and rebuild.
        </p>
      ) : (
        <ul className="space-y-3">
          {arcs.map((arc) => {
            // Only part of an arc is rendered at any given time, so show which
            // chapters are actually here rather than a bare count.
            const numbers = arc.entries.map((e) => e.number);
            const first = Math.min(...numbers);
            const last = Math.max(...numbers);
            const range = first === last ? `Ch. ${first}` : `Ch. ${first}–${last}`;

            return (
              <li key={arc.arcSlug}>
                <Link
                  href={`/arc/${arc.arcSlug}`}
                  className="flex items-baseline justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="min-w-0 font-serif text-lg text-stone-100">
                    {arc.shortTitle}
                    {arc.name && (
                      <>
                        <span className="text-stone-500">: </span>
                        <span className="text-stone-200">{arc.name}</span>
                      </>
                    )}
                  </span>
                  <span className="shrink-0 text-right font-sans text-sm text-stone-500">
                    {arc.chapterCount} {arc.chapterCount === 1 ? "chapter" : "chapters"}
                    <span className="ml-2 text-stone-600">{range}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
