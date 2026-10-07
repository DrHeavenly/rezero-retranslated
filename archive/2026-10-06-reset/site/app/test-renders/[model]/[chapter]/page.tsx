import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { assertTestRendersViewable } from "@/lib/testRenders";

const ROOT = path.join(process.cwd(), "test_renders");

function readRender(model: string, chapter: string): { title: string; body: string } | null {
  const safe = /^[\w.-]+$/;
  if (!safe.test(model) || !safe.test(chapter)) return null;
  const file = path.join(ROOT, model, `${chapter}.md`);
  if (!file.startsWith(ROOT + path.sep)) return null;
  let text: string;
  try {
    text = fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
  const lines = text.split("\n");
  const title = lines[0]?.startsWith("# ") ? lines[0].slice(2) : chapter;
  const body = lines[0]?.startsWith("# ") ? lines.slice(1).join("\n").trim() : text;
  return { title, body };
}

export default async function TestRenderChapterPage({
  params,
}: {
  params: Promise<{ model: string; chapter: string }>;
}) {
  assertTestRendersViewable();
  const { model, chapter } = await params;
  const entry = readRender(model, chapter);
  if (!entry) notFound();
  return (
    <>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-xs uppercase tracking-wide opacity-60">
          <Link href="/test-renders" className="underline underline-offset-4">
            Test renders
          </Link>{" "}
          / {model} — not a published final
        </p>
        <h1 className="mt-2 text-2xl font-semibold">{entry.title}</h1>
        {/* Test renders have no Dialogue Assist map, so ChapterProse (which requires one) is not used here. */}
        <div className="mt-8 space-y-5 leading-relaxed [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_hr]:my-8">
          <ReactMarkdown>{entry.body}</ReactMarkdown>
        </div>
      </main>
    </>
  );
}
