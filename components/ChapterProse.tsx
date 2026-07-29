import ReactMarkdown, { type Components } from "react-markdown";
import { Ornament } from "@/components/art/Sigil";

/**
 * The reading surface.
 *
 * Scene breaks are drawn as a ruled ornament rather than typed as `* * *`, and
 * the opening paragraph takes a drop cap where one actually works. Everything
 * else stays deliberately plain: the prose is the design.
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

/**
 * Roughly one line of the reading column. The measure is 70ch, and prose runs
 * a little narrower than the `ch` unit's reference glyph, so a line lands
 * around here.
 */
const CHARS_PER_LINE = 76;

/**
 * Whether the entry should open on a dropped initial.
 *
 * A drop cap needs two things the source does not always give us:
 *
 * 1. **A paragraph tall enough to hold it.** Plenty of chapters open on a
 *    single deliberate beat — "No sound came out of her." — and a letter sized
 *    for three lines simply hangs off the bottom of a one-line paragraph.
 * 2. **A letter to drop.** Chapters that open mid-dialogue start on a curly
 *    quote, and a dropped `"` reads as a typo rather than a flourish.
 *
 * Anything failing either test opens plain, which is also what a printed book
 * does with a chapter that starts on a line of dialogue.
 */
function wantsDropCap(markdown: string): boolean {
  const firstBlock = markdown.split(/\n\s*\n/).find((b) => b.trim().length > 0)?.trim();
  if (!firstBlock) return false;

  // Only a plain paragraph — not a heading, scene break, or set-apart text.
  if (/^(#{1,6}\s|>|\*\*\*|---)/.test(firstBlock)) return false;

  // Must begin on an actual letter.
  if (!/^\p{L}/u.test(firstBlock)) return false;

  // Must run to at least two lines, so the initial has something to sit against.
  return firstBlock.length > CHARS_PER_LINE * 1.2;
}

export default function ChapterProse({ markdown }: { markdown: string }) {
  const dropCap = wantsDropCap(markdown);

  return (
    <div
      className={`prose-body font-serif text-[1.0625rem] leading-relaxed text-stone-300 sm:text-[1.1875rem] ${
        dropCap ? "prose-body--dropcap" : ""
      }`}
    >
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}
