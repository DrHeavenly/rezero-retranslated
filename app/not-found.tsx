import Link from "next/link";
import { EmiliaInsignia } from "@/components/art/Insignia";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <EmiliaInsignia size={82} className="mb-8 opacity-80" />
      <p className="eyebrow">Nothing here</p>
      <h1 className="mt-3 font-serif text-2xl text-ink sm:text-3xl">Page not found</h1>
      <p className="mt-4 font-sans text-sm text-faint">
        That arc, chapter, or route doesn&apos;t exist.
      </p>
      <hr className="rule-accent mt-8 w-24" />
      <Link
        href="/"
        className="mt-8 font-sans text-sm text-muted transition-colors hover:text-ink"
      >
        ← Back to the library
      </Link>
    </main>
  );
}
