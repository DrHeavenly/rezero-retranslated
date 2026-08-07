import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Header from "@/components/Header";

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
  const renders = listRenders();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Test renders</h1>
        <p className="mt-2 text-sm opacity-70">
          Unpublished pipeline output for side-by-side evaluation. Nothing here is a final.
        </p>
        {renders.length === 0 && <p className="mt-6">No test renders on disk.</p>}
        {renders.map(({ model, chapters }) => (
          <section key={model} className="mt-8">
            <h2 className="text-lg font-medium">{model}</h2>
            <ul className="mt-2 space-y-1">
              {chapters.map((c) => (
                <li key={c}>
                  <Link className="underline underline-offset-4" href={`/test-renders/${model}/${c}`}>
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
