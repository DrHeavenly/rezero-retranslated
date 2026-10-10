/** The edition's four-pointed star, as used in the wordmark and end marks. */
export default function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M16 2.5c.9 7.6 5.9 12.6 13.5 13.5-7.6.9-12.6 5.9-13.5 13.5C15.1 21.9 10.1 16.9 2.5 16 10.1 15.1 15.1 10.1 16 2.5Z" fill="currentColor" />
      <circle cx="16" cy="16" r="2.2" fill="var(--paper)" />
    </svg>
  );
}
