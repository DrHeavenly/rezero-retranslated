"use client";

import { useMemo } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Ornament } from "@/components/art/Sigil";
import { useDialogueAssist } from "@/lib/readingPrefs";

type MarkdownNode = {
  type?: string;
  value?: string;
  children?: MarkdownNode[];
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

function speakerPlugin(speakers: string[]) {
  return () => (tree: MarkdownNode) => {
    let dialogueIndex = 0;
    const visit = (node: MarkdownNode) => {
      if (node.type === "paragraph" && startsWithDialogue(node)) {
        const speaker = speakers[dialogueIndex++];
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, "data-dialogue-speaker": speaker };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
    if (dialogueIndex !== speakers.length) {
      throw new Error(`Dialogue Assist map has ${speakers.length} labels for ${dialogueIndex} dialogue paragraphs`);
    }
  };
}

function proseComponents(enabled: boolean): Components {
  return {
    hr: () => (
      <div role="presentation" aria-hidden="true" className="my-12 flex justify-center">
        <Ornament className="h-4 w-[min(15rem,60%)] text-accent/40" />
      </div>
    ),
    h1: ({ children }) => (
      <h2 className="mb-6 mt-14 text-center font-serif text-xl text-ink">{children}</h2>
    ),
    h2: ({ children }) => (
      <h3 className="mb-6 mt-14 text-center font-serif text-lg text-ink">{children}</h3>
    ),
    p: ({ children, node }) => {
      const speaker = node?.properties?.["data-dialogue-speaker"];
      return (
        <p className="mb-6 leading-[1.78] [hanging-punctuation:first_last] last:mb-0">
          {enabled && typeof speaker === "string" && (
            <span className="mr-[0.4em] text-[1.08em] font-medium tracking-[0.06em] text-accent/75 [font-variant-caps:all-small-caps]">
              {speaker}:
            </span>
          )}
          {children}
        </p>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="my-9 border-l border-accent/25 pl-4 text-[0.97em] not-italic text-muted sm:pl-6">
        {children}
      </blockquote>
    ),
    em: ({ children }) => <em className="italic text-ink">{children}</em>,
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  };
}

export default function ChapterProse({ markdown, speakers }: { markdown: string; speakers: string[] }) {
  const enabled = useDialogueAssist();
  const components = useMemo(() => proseComponents(enabled), [enabled]);
  const remarkPlugins = useMemo(() => [speakerPlugin(speakers)], [speakers]);

  return (
    // Type size belongs to `.prose-body` in globals.css, which is where the
    // reader's text-size preference multiplies in.
    <div className="prose-body min-w-0 font-serif leading-relaxed text-body">
      <ReactMarkdown components={components} remarkPlugins={remarkPlugins}>{markdown}</ReactMarkdown>
    </div>
  );
}
