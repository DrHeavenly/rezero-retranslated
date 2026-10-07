import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  RENDER_COMPARISONS,
  assertTestRendersViewable,
  loadComparison,
} from "@/lib/testRenders";
import RenderComparison from "@/components/RenderComparison";

export const metadata: Metadata = {
  title: "Model comparison",
  description:
    "The same chapter translated and revised by different models under the project's own rules, aligned paragraph by paragraph against the Japanese.",
};

export default async function CompareRendersPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  assertTestRendersViewable();

  const { id } = await searchParams;
  const spec = RENDER_COMPARISONS.find((c) => c.id === id) ?? RENDER_COMPARISONS[0];
  if (!spec) notFound();
  const data = loadComparison(spec.id);
  if (!data) notFound();

  const present = data.columns.filter((c) => c.present);

  return (
    <main className="mx-auto max-w-[100rem] px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/test-renders" className="eyebrow tap transition-colors hover:text-body">
          ← Test renders
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-8 pt-4">
        <p className="eyebrow">Model comparison — not a published final</p>
        <h1 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
          {spec.label}
        </h1>
        <p className="mt-5 max-w-[64ch] font-sans text-sm leading-relaxed text-muted">
          {spec.question}
        </p>
        <p className="mt-4 max-w-[64ch] font-sans text-sm leading-relaxed text-faint">
          The rows below are aligned, not matched up by eye. Every arm passes{" "}
          <code className="font-mono text-[0.8125rem]">structure_gate.py</code>, which requires a
          candidate to match its raw paragraph for paragraph and divider for divider — so row{" "}
          <em>n</em> is the same paragraph of the Japanese in every column.
        </p>
      </header>

      {/* ---- The arms, and what each one measures out to ------------------ */}
      <section aria-label="The arms" className="mt-10">
        <h2 className="eyebrow">The arms</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse font-sans text-sm">
            <thead>
              <tr className="border-b border-[var(--rule-strong)] text-left">
                <Th>Model</Th>
                <Th>Effort</Th>
                <Th>Title as rendered</Th>
                <Th numeric>Paragraphs</Th>
                <Th numeric>Words</Th>
                <Th numeric>Chars / JP char</Th>
              </tr>
            </thead>
            <tbody>
              {data.columns.map((c) => (
                <tr key={c.slug} className="border-b border-[var(--rule)] align-top">
                  <Td>
                    <span className="text-ink">{c.model}</span>
                    <span className="mt-0.5 block text-[0.6875rem] leading-snug text-faint">
                      {c.provenance}
                    </span>
                    {c.caveat && (
                      <span className="mt-1.5 block max-w-[46ch] border-l-2 border-[var(--ember)] pl-2 text-[0.6875rem] leading-snug text-ember">
                        {c.caveat}
                      </span>
                    )}
                  </Td>
                  <Td>{c.effort}</Td>
                  <Td>
                    {c.present ? (
                      <span className="font-serif text-ink">{c.title ?? "—"}</span>
                    ) : (
                      <span className="text-ghost">pending</span>
                    )}
                  </Td>
                  <Td numeric>
                    {c.stats ? (
                      <span className={c.misaligned ? "text-crimson" : undefined}>
                        {c.stats.paragraphs}
                      </span>
                    ) : (
                      "—"
                    )}
                  </Td>
                  <Td numeric>{c.stats ? c.stats.words.toLocaleString() : "—"}</Td>
                  <Td numeric>{c.stats ? c.stats.ratio.toFixed(2) : "—"}</Td>
                </tr>
              ))}
              <tr className="align-top">
                <Td>
                  <span className="text-muted">Japanese source</span>
                  <span className="mt-0.5 block text-[0.6875rem] leading-snug text-faint">
                    {spec.raw}
                  </span>
                </Td>
                <Td>—</Td>
                <Td>
                  <span className="font-serif text-muted" lang="ja">
                    {data.rawTitle}
                  </span>
                </Td>
                <Td numeric>{data.rawBlocks.length}</Td>
                <Td numeric>—</Td>
                <Td numeric>{data.jpChars.toLocaleString()} non-space chars</Td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-[64ch] font-sans text-xs leading-relaxed text-faint">
          Characters per Japanese character is <code className="font-mono">check_render.py</code>
          &rsquo;s DL-0022 diagnostic, computed the way the checker computes it — English body
          length with its spaces, over the raw body&rsquo;s non-whitespace characters — with an
          expected band of 2.2–3.0. It measures length, not quality: an arm inside the band can
          still be wrong, and an outlier only earns a completeness audit, never padding or cutting
          to hit the number.
        </p>
      </section>

      {present.length === 0 ? (
        <p className="mt-10 font-sans text-sm text-faint">
          No arm has produced a file yet. Drop one at{" "}
          <code className="font-mono">test_renders/&lt;variant&gt;/{spec.file}</code>.
        </p>
      ) : (
        <RenderComparison
          rawBlocks={data.rawBlocks}
          columns={data.columns.map(({ slug, model, effort, present, misaligned, blocks }) => ({
            slug,
            model,
            effort,
            present,
            misaligned,
            blocks,
          }))}
        />
      )}
    </main>
  );
}

function Th({ children, numeric }: { children: React.ReactNode; numeric?: boolean }) {
  return (
    <th
      scope="col"
      className={`px-3 py-2 text-[0.625rem] font-normal uppercase tracking-[0.14em] text-faint ${
        numeric ? "text-right" : ""
      }`}
    >
      {children}
    </th>
  );
}

function Td({ children, numeric }: { children: React.ReactNode; numeric?: boolean }) {
  return (
    <td className={`px-3 py-3 text-body ${numeric ? "text-right tabular-nums" : ""}`}>
      {children}
    </td>
  );
}
