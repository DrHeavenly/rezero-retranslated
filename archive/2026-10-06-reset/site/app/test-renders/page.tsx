import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import {
  RENDER_COMPARISONS,
  assertTestRendersViewable,
  loadComparison,
} from "@/lib/testRenders";

export const metadata: Metadata = { title: "Test renders" };

const ROOT = path.join(process.cwd(), "test_renders");

/** Test renders live in `test_renders/<model>/<chapter>.md`; `_work` holds intermediates and is never listed. */
function listRenders(): { model: string; chapters: string[] }[] {
  let models: fs.Dirent[];
  try {
    models = fs.readdirSync(ROOT, { withFileTypes: true });
  } catch {
    return [];
  }
  return models
    .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
    .map((d) => ({
      model: d.name,
      chapters: fs
        .readdirSync(path.join(ROOT, d.name))
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.replace(/\.md$/, ""))
        .sort(),
    }))
    .filter((m) => m.chapters.length > 0);
}

export default function TestRendersPage() {
  assertTestRendersViewable();

  const renders = listRenders();
  const comparisons = RENDER_COMPARISONS.map((spec) => {
    const data = loadComparison(spec.id);
    return {
      spec,
      arms: data?.columns.filter((c) => c.present).length ?? 0,
      total: data?.columns.length ?? 0,
    };
  });

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow tap transition-colors hover:text-body">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-8 pt-4">
        <p className="eyebrow">Workbench</p>
        <h1 className="mt-3 font-serif text-3xl leading-tight text-ink">Test renders</h1>
        <p className="mt-4 max-w-[62ch] font-sans text-sm leading-relaxed text-muted">
          Unpublished pipeline output, kept for side-by-side evaluation. Nothing here is a final
          and nothing here publishes — <code className="font-mono text-[0.8125rem]">test_renders</code>{" "}
          is ignored by the library walker, so even a file named{" "}
          <code className="font-mono text-[0.8125rem]">*_final.md</code> stays out of the site.
        </p>
      </header>

      {comparisons.length > 0 && (
        <section className="mt-10">
          <h2 className="eyebrow">Model comparisons</h2>
          <ul className="mt-3">
            {comparisons.map(({ spec, arms, total }) => (
              <li key={spec.id}>
                <Link
                  href={`/test-renders/compare?id=${spec.id}`}
                  className="row flex items-baseline justify-between gap-4 px-3 py-4"
                >
                  <span className="font-serif text-base text-ink">{spec.label}</span>
                  <span className="shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                    {arms} of {total} arms
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="eyebrow">Everything on disk</h2>
        {renders.length === 0 && (
          <p className="mt-3 font-sans text-sm text-faint">No test renders on disk.</p>
        )}
        {renders.map(({ model, chapters }) => (
          <div key={model} className="mt-6">
            <h3 className="font-sans text-sm text-muted">{model}</h3>
            <ul className="mt-1">
              {chapters.map((c) => (
                <li key={c}>
                  <Link
                    href={`/test-renders/${model}/${c}`}
                    className="row block px-3 py-3 font-sans text-sm text-body"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
