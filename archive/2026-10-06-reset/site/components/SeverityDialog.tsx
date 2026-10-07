"use client";

import { useEffect, useRef } from "react";
import type { DivergenceExample } from "@/lib/comparisons";

/**
 * A count you can open.
 *
 * A number on its own asks to be trusted. These figures came from reading the
 * chapter, so the figure itself is the control: click it and you get worked
 * examples from that band, with the Japanese beside both English versions, and
 * you can go check them. Where a band has more instances than are shown, the
 * dialog says so rather than implying the list is the whole count.
 *
 * Built on <dialog>, so focus trapping, Escape, and inertness of the page
 * behind it are the platform's job rather than ours.
 */

export type Tone = "major" | "medium" | "minor" | "mechanical" | "total";

const TONE_TEXT: Record<Tone, string> = {
  total: "text-accent",
  major: "text-crimson",
  medium: "text-ember",
  minor: "text-verdigris",
  mechanical: "text-rose",
};

export default function SeverityDialog({
  n,
  label,
  tone,
  chapterLabel,
  description,
  examples,
}: {
  n: number;
  label: string;
  tone: Tone;
  chapterLabel: string;
  description: string;
  examples: DivergenceExample[];
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // Clicking the backdrop should close it; <dialog> reports backdrop clicks as
  // clicks on the dialog itself, so compare against its box.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function onClick(e: MouseEvent) {
      if (!el || e.target !== el) return;
      const r = el.getBoundingClientRect();
      const outside =
        e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (outside) el.close();
    }
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, []);

  const openable = examples.length > 0;

  return (
    <>
      <button
        type="button"
        disabled={!openable}
        onClick={() => ref.current?.showModal()}
        className={`group block text-left ${openable ? "cursor-pointer" : "cursor-default"}`}
        aria-label={openable ? `${n} ${label} — show examples` : `${n} ${label}`}
      >
        <span
          className={`block font-serif text-2xl leading-none tabular-nums ${TONE_TEXT[tone]} ${
            openable ? "transition-opacity group-hover:opacity-70" : ""
          }`}
        >
          {n}
        </span>
        <span className="mt-1.5 block font-sans text-[0.625rem] uppercase tracking-[0.14em] text-faint">
          {label}
          {openable && (
            <span
              aria-hidden="true"
              className="ml-1 inline-block text-[0.6875rem] leading-none opacity-60 transition-opacity group-hover:opacity-100"
            >
              ⌄
            </span>
          )}
        </span>
      </button>

      <dialog
        ref={ref}
        className="m-auto w-[min(46rem,calc(100vw-2rem))] rounded-sm border border-[var(--rule-strong)] bg-raised p-0 text-body backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="max-h-[min(80vh,44rem)] overflow-y-auto overscroll-contain">
          <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--rule)] bg-raised px-5 py-4">
            <div className="min-w-0">
              <p className="eyebrow">{chapterLabel}</p>
              <h2 className={`mt-1 font-serif text-xl ${TONE_TEXT[tone]}`}>
                {n} {label.toLowerCase()}
              </h2>
              <p className="mt-1.5 max-w-[54ch] font-sans text-xs leading-relaxed text-faint">
                {description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="-m-2 shrink-0 p-2 font-sans text-lg leading-none text-faint transition-colors hover:text-ink"
            >
              ✕
            </button>
          </header>

          <div className="space-y-6 px-5 py-5">
            <p className="font-sans text-xs text-faint">
              {examples.length === n
                ? `All ${n} shown.`
                : `${examples.length} of ${n} shown — a sample, not the full list.`}
            </p>

            {examples.map((ex, i) => (
              <article key={i} className="border-t border-[var(--rule)] pt-4 first:border-t-0 first:pt-0">
                <p
                  lang="ja"
                  className="rounded-sm border border-[var(--rule)] bg-[var(--hover)] px-3 py-2.5 font-sans text-[0.8125rem] leading-[1.9] text-muted [overflow-wrap:anywhere]"
                >
                  {ex.japanese}
                </p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-sm border border-[var(--rule)] bg-[var(--hover)] px-3 py-2.5">
                    <p className="mb-1.5 font-sans text-[0.5625rem] uppercase tracking-[0.16em] text-faint">
                      Fan translation
                    </p>
                    <p className="font-serif text-[0.875rem] leading-relaxed text-ink [overflow-wrap:anywhere]">
                      {ex.wct}
                    </p>
                  </div>
                  <div className="rounded-sm border border-accent/30 bg-accent/[0.04] px-3 py-2.5">
                    <p className="mb-1.5 font-sans text-[0.5625rem] uppercase tracking-[0.16em] text-faint">
                      This translation
                    </p>
                    <p className="font-serif text-[0.875rem] leading-relaxed text-ink [overflow-wrap:anywhere]">
                      {ex.ours}
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-muted">{ex.note}</p>
              </article>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
