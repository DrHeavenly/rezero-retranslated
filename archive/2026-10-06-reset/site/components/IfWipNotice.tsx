/**
 * What is actually true of the IF routes, stated plainly.
 *
 * These files predate the current pipeline: they were produced under the old
 * system and never received the bilingual revision pass that every main-story
 * chapter now has to clear before it is published. They are kept up because a
 * rough version people can read beats nothing, but a reader deserves to know
 * they are reading the weakest text on the site, and that it is queued to be
 * redone rather than left as it is.
 */
export default function IfWipNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Status of the IF route translations"
      className={
        compact
          ? "border-y border-rule py-3 font-sans text-xs leading-relaxed text-muted"
          : "plate px-4 py-4 font-sans text-sm leading-relaxed text-muted sm:px-5"
      }
      style={{ "--section-accent": "var(--ember)" } as React.CSSProperties}
    >
      <strong className="font-semibold text-ink">
        These routes are awaiting a full re-translation.
      </strong>{" "}
      They were translated under the project&rsquo;s older system and, unlike the main story, have
      had <em className="not-italic text-body">no revision pass and no editing pass</em> — nothing
      checked them line by line against the Japanese. Expect rougher prose and more errors than
      anywhere else on the site. All of them are queued to be redone from the raws under the current
      pipeline.
    </aside>
  );
}
