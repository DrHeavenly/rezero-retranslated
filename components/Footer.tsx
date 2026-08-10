import Link from "next/link";
import { SOURCE_SITE_LABEL, SOURCE_WORK_URL } from "@/lib/source";

/**
 * The site's standing disclosure, in the page furniture.
 *
 * This replaces the banner that used to sit at the top of every index and
 * reading page. The facts a fan edition owes its reader — that it is
 * unofficial, whose work it is, and where the Japanese original lives — are
 * still on every page and still one click from the full note; they just no
 * longer stand between the reader and the first line of the chapter.
 */
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
        <p className="font-sans text-xs leading-relaxed text-faint">
          An independent, unofficial fan translation of{" "}
          <span className="text-muted">Re:Zero kara Hajimeru Isekai Seikatsu</span> by{" "}
          <span className="text-muted">Tappei Nagatsuki</span>. All rights to the work belong to the
          author and its publishers. No affiliation with any official English release.
        </p>
        <nav
          aria-label="About this edition"
          className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs"
        >
          <Link
            href="/about"
            className="tap text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent"
          >
            How this edition is made
          </Link>
          <a
            href={SOURCE_WORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tap text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent"
          >
            Read the original on {SOURCE_SITE_LABEL}
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
