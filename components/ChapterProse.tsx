import type { SpeakerLabels } from "@/lib/dialogueAssist";
import { chapterHtml } from "@/lib/prose";

/**
 * A chapter's text. It goes in as one string: nothing in it is interactive, and as
 * React elements its hundreds of paragraphs would each be described a second time in
 * the page's data and worked through in the browser.
 *
 * Type size belongs to `.prose-body` in globals.css, which is where the reader's
 * text-size preference multiplies in.
 */
export default function ChapterProse({ markdown, speakers }: { markdown: string; speakers: SpeakerLabels }) {
  return <div className="prose-body" dangerouslySetInnerHTML={{ __html: chapterHtml(markdown, speakers) }} />;
}
