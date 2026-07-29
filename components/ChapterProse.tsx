import ReactMarkdown, { type Components } from "react-markdown";
import { Ornament } from "@/components/art/Sigil";

/**
 * The reading surface.
 *
 * Scene breaks are drawn as a ruled ornament rather than typed as `* * *`.
 * Everything else stays deliberately plain: the prose is the design.
 */
const components: Components = {
  hr: () => (
    <div role="presentation" aria-hidden="true" className="my-12 flex justify-center">
      <Ornament className="h-4 w-[min(15rem,60%)] text-amber-200/40" />
    </div>
  ),
  h1: ({ children }) => (
    <h2 className="mb-6 mt-14 text-center font-serif text-xl text-stone-100">{children}</h2>
  ),
  h2: ({ children }) => (
    <h3 className="mb-6 mt-14 text-center font-serif text-lg text-stone-100">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mb-6 leading-[1.78] [hanging-punctuation:first_last] last:mb-0">{children}</p>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-9 border-l border-amber-200/25 pl-6 text-[0.97em] not-italic text-stone-400">
      {children}
    </blockquote>
  ),
  em: ({ children }) => <em className="italic text-stone-200">{children}</em>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
};

export default function ChapterProse({ markdown }: { markdown: string }) {
  return (
    <div className="prose-body font-serif text-[1.0625rem] leading-relaxed text-stone-300 sm:text-[1.1875rem]">
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}
