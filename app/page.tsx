import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";
import { TranslationNotice } from "@/components/TranslationNotice";
import { ArcSigil, Crest } from "@/components/art/Sigil";
import IfSigil from "@/components/art/IfSigil";
import ArtCredit from "@/components/ArtCredit";
import { arcAccent, ifAccent } from "@/lib/palette";

export default function LibraryPage() {
  const arcs = getArcs();
  const ifStories = getIfStories();

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
      {/* Title plate. The crest carries the page; the type sits under it rather
          than fighting it for the top of the screen. */}
      <header className="relative pt-14 pb-12 text-center sm:pt-20">
        <Crest size={148} className="mx-auto text-amber-200/35 sm:size-[184px]" />
        <p className="eyebrow mt-8">A new English rendering</p>
        <h1 className="mx-auto mt-3 max-w-[18ch] font-serif text-[2rem] leading-[1.15] text-stone-100 sm:text-[2.75rem]">
          Re:Zero
          <span className="mt-1 block font-serif text-lg font-normal italic text-stone-400 sm:text-xl">
            Starting Life in Another World
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-[46ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          The web novel translated from the original Japanese and rendered to read the way the
          published novels read.
        </p>
        <ArtCredit artKey="crest" className="mt-10" />
      </header>

      <TranslationNotice />

      {/* Main story ------------------------------------------------------- */}
      <section className="mt-14">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">Main Story</h2>
          <span className="font-sans text-[0.6875rem] tracking-wide text-stone-600">
            {arcs.length} {arcs.length === 1 ? "arc" : "arcs"}
          </span>
        </div>
        <hr className="rule-accent mb-1" />

        {arcs.length === 0 ? (
          <p className="border-y border-white/10 py-6 text-stone-400">
            No chapters found yet. Drop <code className="text-stone-300">*_final.md</code> files
            anywhere in this repo (flat or under an <code className="text-stone-300">arcNN/</code>{" "}
            folder) and rebuild.
          </p>
        ) : (
          <ul>
            {arcs.map((arc) => {
              // Only part of an arc is rendered at any given time, so show which
              // chapters are actually here rather than a bare count.
              const numbers = arc.entries.map((e) => e.number);
              const first = Math.min(...numbers);
              const last = Math.max(...numbers);
              const range = first === last ? `Ch. ${first}` : `Ch. ${first}–${last}`;
              const accent = arcAccent(arc.arc);

              return (
                <li key={arc.arcSlug}>
                  <Link
                    href={`/arc/${arc.arcSlug}`}
                    className="row group flex items-center gap-4 py-5 pl-4 pr-1 sm:gap-5 sm:pl-5"
                    style={{ "--accent": accent } as React.CSSProperties}
                  >
                    <ArcSigil
                      arc={arc.arc}
                      size={44}
                      className="shrink-0 opacity-55 transition-opacity duration-200 group-hover:opacity-95"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans text-[0.6875rem] tracking-[0.18em] text-stone-600 uppercase">
                        {arc.shortTitle}
                      </span>
                      <span className="mt-0.5 block truncate font-serif text-lg text-stone-100 sm:text-xl">
                        {arc.name ?? arc.shortTitle}
                      </span>
                    </span>
                    <span className="shrink-0 text-right font-sans text-xs text-stone-500">
                      <span className="block tabular-nums">{arc.chapterCount}</span>
                      <span className="mt-0.5 block text-[0.6875rem] text-stone-600">{range}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* IF routes -------------------------------------------------------- */}
      {ifStories.length > 0 && (
        <section className="mt-16">
          <div className="mb-1 flex items-baseline justify-between gap-4">
            <h2 className="eyebrow flex items-center gap-2">
              IF Routes
              <span className="rounded-sm border border-amber-400/50 bg-amber-400/10 px-1 py-px text-[0.5625rem] font-semibold tracking-[0.12em] text-amber-300">
                WIP
              </span>
            </h2>
            <Link
              href="/if"
              className="font-sans text-[0.6875rem] tracking-wide text-stone-600 transition-colors hover:text-stone-400"
            >
              All routes →
            </Link>
          </div>
          <hr className="rule-accent mb-1" />
          <p className="py-4 font-sans text-sm leading-relaxed text-stone-500">
            Self-contained alternate timelines, each asking what the story becomes if one choice
            goes the other way.
          </p>
          {/* Single column on purpose: a grid's last row would only close its
              last cell, leaving the run's bottom rule half-drawn. */}
          <ul>
            {ifStories.map((story) => (
              <li key={story.story}>
                <Link
                  href={`/if/${story.story}`}
                  className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5"
                  style={{ "--accent": ifAccent(story.story) } as React.CSSProperties}
                >
                  <IfSigil
                    story={story.story}
                    size={38}
                    className="shrink-0 opacity-55 transition-opacity duration-200 group-hover:opacity-95"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-serif text-base text-stone-100">
                      {story.label}
                    </span>
                    <span className="mt-0.5 block truncate font-sans text-xs text-stone-500">
                      {story.title}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ArtCredit artKey="if-sigil" className="mt-5 text-right" />
        </section>
      )}
    </main>
  );
}
