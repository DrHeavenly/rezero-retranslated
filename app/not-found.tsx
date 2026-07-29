import Link from "next/link";
import { Sigil } from "@/components/art/Sigil";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <Sigil seed="not-found" size={72} broken className="mb-8 text-amber-200/25" />
      <p className="eyebrow">Nothing here</p>
      <h1 className="mt-3 font-serif text-2xl text-stone-100 sm:text-3xl">Page not found</h1>
      <p className="mt-4 font-sans text-sm text-stone-500">
        That arc, chapter, or route doesn&apos;t exist.
      </p>
      <hr className="rule-accent mt-8 w-24" />
      <Link
        href="/"
        className="mt-8 font-sans text-sm text-stone-400 transition-colors hover:text-stone-100"
      >
        ← Back to the library
      </Link>
    </main>
  );
}
