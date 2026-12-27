import type { SpeakerLabels } from "@/lib/dialogueAssist";
import { chapterHtml } from "@/lib/prose";

/**
 * A chapter's text. It goes in as one string: nothing in it is interactive, and as
 * React elements its hundreds of paragraphs would each be described a second time in
 * the page's data and worked through in the browser.
 *
 * `search` names the page in full-text search results (see lib/fullTextSearch.ts).
 */
export default function ChapterProse({ markdown, speakers, search }: { markdown: string; speakers: SpeakerLabels; search: { title: string; context: string } }) {
  return (
    <div data-pagefind-body="">
      <span hidden data-pagefind-meta={`title:${search.title}`} />
      <span hidden data-pagefind-meta={`context:${search.context}`} />
      {/* Type size belongs to `.prose-body` in globals.css, which is where the
          reader's text-size preference multiplies in. */}
      <div className="prose-body" dangerouslySetInnerHTML={{ __html: chapterHtml(markdown, speakers) }} />
    </div>
  );
}
