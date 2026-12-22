import ReactMarkdown, { type Components } from "react-markdown";
import { paragraphKey, type SpeakerLabels } from "@/lib/dialogueAssist";

/* Rendered on the server. Dialogue Attribution labels are always in the HTML and shown
   or hidden by CSS from `data-dialogue-attribution` on <html>, which a pre-paint script
   in the root layout sets, so the toggle needs no client rendering. */

type MarkdownNode = {
  type?: string;
  value?: string;
  children?: MarkdownNode[];
  position?: { start: { offset?: number }; end: { offset?: number } };
  data?: { hProperties?: Record<string, unknown> };
};

function startsWithDialogue(node: MarkdownNode): boolean {
  function firstText(current: MarkdownNode): string | undefined {
    if (current.type === "text" && current.value?.trim()) return current.value;
    for (const child of current.children ?? []) {
      const value = firstText(child);
      if (value) return value;
    }
  }
  const value = firstText(node)?.trimStart();
  return value?.startsWith("“") || value?.startsWith('"') || false;
}

/** Attaches each dialogue paragraph's label, matched by the paragraph's own text. */
function speakerPlugin(labels: SpeakerLabels) {
  return () => (tree: MarkdownNode, file: { value: unknown }) => {
    const source = String(file.value);
    const seen = new Map<string, number>();
    const visit = (node: MarkdownNode) => {
      const start = node.position?.start.offset;
      const end = node.position?.end.offset;
      if (node.type === "paragraph" && startsWithDialogue(node) && start !== undefined && end !== undefined) {
        const key = paragraphKey(source.slice(start, end));
        const n = (seen.get(key) ?? 0) + 1;
        seen.set(key, n);
        const speaker = labels[n === 1 ? key : `${key}~${n}`];
        if (speaker) {
          node.data ??= {};
          node.data.hProperties = { ...node.data.hProperties, "data-speaker": speaker };
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

/* The reading column is monochrome on purpose. A speaker label, a quoted block
   and a scene break all still need to be told apart from the prose around them,
   but they are told apart typographically, the way they would be in a printed
   book. Colour inside a column of text is one more thing the eye has to decide
   to ignore, and over a four-thousand-word chapter it costs more than it marks. */
const components: Components = {
  hr: () => <div className="scene-break" role="separator"><i /><i /><i /></div>,
  // The page's own title is the h1.
  h1: ({ children }) => <h2>{children}</h2>,
  h2: ({ children }) => <h3>{children}</h3>,
  p: ({ children, node }) => {
    const speaker = node?.properties?.["dataSpeaker"] ?? node?.properties?.["data-speaker"];
    return (
      <p id={typeof node?.position?.start.offset === "number" ? `p-${node.position.start.offset}` : undefined}>
        {typeof speaker === "string" && <span className="speaker" data-pagefind-ignore="">{speaker}: </span>}
        {children}
      </p>
    );
  },
};

/** `search` names the page in full-text search results (see lib/fullTextSearch.ts). */
export default function ChapterProse({ markdown, speakers, search }: { markdown: string; speakers: SpeakerLabels; search: { title: string; context: string } }) {
  const remarkPlugins = Object.keys(speakers).length ? [speakerPlugin(speakers)] : [];
  return (
    // Type size belongs to `.prose-body` in globals.css, which is where the
    // reader's text-size preference multiplies in.
    <div className="prose-body" data-pagefind-body="">
      <span hidden data-pagefind-meta={`title:${search.title}`} />
      <span hidden data-pagefind-meta={`context:${search.context}`} />
      <ReactMarkdown components={components} remarkPlugins={remarkPlugins}>{markdown}</ReactMarkdown>
    </div>
  );
}
