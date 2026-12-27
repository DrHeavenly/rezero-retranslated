import { paragraphKey, type SpeakerLabels } from "@/lib/dialogueAssist";

/**
 * The finals use three pieces of Markdown: paragraphs, `*italics*` and `***` scene
 * breaks. tools/translation.py accepts nothing else, so this is the whole reader,
 * for the pages (chapterHtml) and the EPUBs (lib/epub.ts) alike.
 */

export const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type Block = { kind: "break" } | {
  kind: "paragraph";
  /** Where it starts in the body, in characters: its lasting address (see chapterHtml). */
  offset: number;
  source: string;
  html: string;
};

export function proseBlocks(markdown: string): Block[] {
  return [...markdown.matchAll(/\S.*(?:\n.*\S.*)*/g)].map((match): Block => {
    const source = match[0].trimEnd();
    if (source === "***") return { kind: "break" };
    // Stop the build rather than publish stray symbols.
    if (/^(?:[#>]|[-+*]\s)|\*\*|[\\`]/.test(source)) throw new Error(`Unsupported Markdown in a final: ${source.slice(0, 80)}`);
    const html = escapeHtml(source).replace(/\*([^*]+)\*/g, "<em>$1</em>");
    if (html.includes("*")) throw new Error(`Unbalanced italics in a final: ${source.slice(0, 80)}`);
    return { kind: "paragraph", offset: match.index, source, html };
  });
}

/**
 * A chapter's text as HTML. Paragraph ids are what saved reading positions, reports
 * and search results point to, so they must not change. Dialogue Attribution labels
 * are always there, matched by each paragraph's own text, and shown or hidden by CSS
 * from `data-dialogue-attribution` on <html>, which a pre-paint script in the root
 * layout sets.
 */
export function chapterHtml(markdown: string, speakers: SpeakerLabels): string {
  const seen = new Map<string, number>();
  return proseBlocks(markdown).map((block) => {
    if (block.kind === "break") return `<div class="scene-break" role="separator"><i></i><i></i><i></i></div>`;
    let label = "";
    if (/^\*?“/.test(block.source)) {
      const key = paragraphKey(block.source);
      const n = (seen.get(key) ?? 0) + 1;
      seen.set(key, n);
      const speaker = speakers[n === 1 ? key : `${key}~${n}`];
      if (speaker) label = `<span class="speaker" data-pagefind-ignore="">${escapeHtml(speaker)}: </span>`;
    }
    return `<p id="p-${block.offset}">${label}${block.html}</p>`;
  }).join("\n");
}
