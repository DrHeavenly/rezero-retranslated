export default function IfWipNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="IF routes work-in-progress notice"
      className={
        compact
          ? "border-y border-amber-300/20 py-3 font-sans text-xs leading-relaxed text-amber-100/65"
          : "border-y border-amber-300/25 bg-amber-300/[0.025] px-4 py-4 font-sans text-sm leading-relaxed text-stone-400 sm:px-5"
      }
    >
      <strong className="font-semibold text-amber-200/90">These translations are unfinished.</strong>{" "}
      The IF routes have not received my human editing pass, and some or all of them may be
      completely retranslated in the future.
    </aside>
  );
}
