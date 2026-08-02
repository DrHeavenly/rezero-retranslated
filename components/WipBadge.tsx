export default function WipBadge({ className = "" }: { className?: string }) {
  return (
    <span
      aria-label="Work in progress"
      title="Work in progress"
      className={`inline-flex shrink-0 items-center rounded-sm border border-amber-400/50 bg-amber-400/10 px-1.5 py-0.5 font-sans text-[0.5625rem] font-semibold leading-none tracking-[0.12em] text-amber-300 ${className}`}
    >
      WIP
    </span>
  );
}
