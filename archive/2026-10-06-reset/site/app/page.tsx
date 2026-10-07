import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import { getIfStories } from "@/lib/ifStories";
import { ArcSigil, Crest } from "@/components/art/Sigil";
import IfSigil from "@/components/art/IfSigil";
import WipBadge from "@/components/WipBadge";
import IfWipNotice from "@/components/IfWipNotice";
import { DEFAULT_ACCENT, arcAccent, ifAccent } from "@/lib/palette";

export default function LibraryPage() {
  const arcs = getArcs();
  const ifStories = getIfStories();

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
      {/* Title plate. The crest carries the page; the type sits under it rather
          than fighting it for the top of the screen. It does not move: this is a
          reading site, and a device turning in the corner of the eye is a cost
          with no reader-facing benefit. */}
      <header className="relative pt-14 pb-12 text-center sm:pt-20">
        {/* The crest is artwork, so it keeps a colour where the chrome around it
            does not — and it takes the amethyst the arcs fall back to rather
            than the interaction accent, which is reserved for things you click. */}
        <Crest
          size={168}
          className="mx-auto opacity-55 sm:size-[200px]"
          style={{ color: DEFAULT_ACCENT }}
        />
        <p className="eyebrow mt-8">A new English rendering</p>
        <h1 className="mx-auto mt-3 max-w-[18ch] font-serif text-[2rem] leading-[1.15] text-ink sm:text-[2.75rem]">
          Re:Zero
          <span className="mt-1 block font-serif text-lg font-normal italic text-muted sm:text-xl">
            Starting Life in Another World
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-pretty font-sans text-sm leading-relaxed text-muted">
          An English translation of the web novel that maximizes accuracy to the Japanese and to the
          author&rsquo;s intent.
        </p>
      </header>

      {/* Main story ------------------------------------------------------- */}
      <section className="mt-14">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="eyebrow">Main Story</h2>
          <span className="font-sans text-[0.6875rem] tracking-wide text-ghost">
            {arcs.length} {arcs.length === 1 ? "arc" : "arcs"}
          </span>
        </div>
        <hr className="rule-accent mb-1" />

        {arcs.length === 0 ? (
          <p className="border-y border-rule py-6 text-muted">
            No chapters are ready to publish yet. Complete translation and the machine
            gate, then rebuild.
          </p>
        ) : (
          <ul>
            {arcs.map((arc) => {
              // Only part of an arc is published at any given time, so show which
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
                    style={{ "--section-accent": accent } as React.CSSProperties}
                  >
                    <ArcSigil
                      arc={arc.arc}
                      size={44}
                      className="shrink-0 opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans text-[0.6875rem] tracking-[0.18em] text-ghost uppercase">
                        {arc.shortTitle}
                      </span>
                      <span className="mt-0.5 block truncate font-serif text-lg text-ink sm:text-xl">
                        {arc.name ?? arc.shortTitle}
                      </span>
                    </span>
                    <span className="shrink-0 text-right font-sans text-xs text-faint">
                      <span className="block tabular-nums">{arc.chapterCount}</span>
                      <span className="mt-0.5 block text-[0.6875rem] text-ghost">{range}</span>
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
        <section
          className="mt-16"
          style={{ "--section-accent": "var(--verdigris)" } as React.CSSProperties}
        >
          <div className="mb-1 flex items-baseline justify-between gap-4">
            <h2 className="eyebrow flex items-center gap-2">
              IF Routes
              <WipBadge />
            </h2>
            <Link
              href="/if"
              className="tap font-sans text-[0.6875rem] tracking-wide text-ghost transition-colors hover:text-muted"
            >
              All routes →
            </Link>
          </div>
          <hr className="rule-accent mb-1" />
          <p className="py-4 font-sans text-sm leading-relaxed text-faint">
            Self-contained alternate timelines, each asking what the story becomes if one choice
            goes the other way.
          </p>
          <IfWipNotice compact />
          {/* Single column on purpose: a grid's last row would only close its
              last cell, leaving the run's bottom rule half-drawn. */}
          <ul>
            {ifStories.map((story) => (
              <li key={story.story}>
                <Link
                  href={`/if/${story.story}`}
                  className="row group flex items-center gap-4 py-4 pl-4 pr-1 sm:pl-5"
                  style={{ "--section-accent": ifAccent(story.story) } as React.CSSProperties}
                >
                  <IfSigil
                    story={story.story}
                    size={38}
                    className="shrink-0 opacity-55 transition-opacity duration-200 group-hover:opacity-95"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-serif text-base text-ink">
                      {story.label}
                    </span>
                    <span className="mt-0.5 block truncate font-sans text-xs text-faint">
                      {story.title}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
