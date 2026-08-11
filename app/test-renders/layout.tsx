import { notFound } from "next/navigation";

/**
 * Test renders never publish.
 *
 * `test_renders/` is unpublished pipeline output — candidate translations kept for
 * side-by-side evaluation. `lib/chapters.ts` already keeps it out of the library, the
 * search index, and the arc pages by walking `final_chapters` only, but these routes
 * read the folder directly, so nothing above them was stopping the deployed site from
 * serving the text to anyone who typed the URL. Until this file existed, it did:
 * `/test-renders` and `/test-renders/drafts/arc07_ch001_final` both returned 200 in
 * production.
 *
 * The gate is the build mode, not the host, so it holds on Vercel, on a preview, and on
 * anything else that serves a production build. `npm run dev` is unaffected, which is
 * where the comparison is meant to be read. To view a production build locally, set
 * `ALLOW_TEST_RENDERS=1` for that run — deliberately an env var and not a code change,
 * so nobody has to edit this file and risk committing the edit.
 */
const blocked = process.env.NODE_ENV === "production" && !process.env.ALLOW_TEST_RENDERS;

export default function TestRendersLayout({ children }: { children: React.ReactNode }) {
  if (blocked) notFound();
  return <>{children}</>;
}
