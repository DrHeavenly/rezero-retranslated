"use client";

import { useMemo } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Ornament } from "@/components/art/Sigil";
import { useDialogueAssist } from "@/lib/readingPrefs";
import { passageHash } from "@/lib/passage";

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

function passagePlugin() {
  return (tree: MarkdownNode) => {
    const seen = new Map<string, number>();
    const text = (node: MarkdownNode): string => node.value ?? node.children?.map(text).join("") ?? "";
    function visit(node: MarkdownNode) {
      if (node.type === "paragraph") {
        const hash = passageHash(text(node));
        const occurrence = (seen.get(hash) ?? 0) + 1;
        seen.set(hash, occurrence);
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, id: `p-${hash}-${occurrence}` };
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}

/* The reading column is monochrome on purpose. A speaker label, a quoted block
   and a scene break all still need to be told apart from the prose around them,
   but they are told apart typographically — by small caps, by an indent, by a
   mark in the gutter — the way they would be in a printed book. Colour inside a
   column of text is one more thing the eye has to decide to ignore, and over a
   four-thousand-word chapter it costs more than it marks. */
function proseComponents(enabled: boolean): Components {
  return {
    hr: () => (
      <div role="presentation" aria-hidden="true" className="my-14 flex justify-center">
        <Ornament className="h-4 w-[min(15rem,60%)] text-ghost" />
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
        <p id={typeof node?.properties?.id === "string" ? node.properties.id : undefined} data-passage="">
          {typeof node?.properties?.id === "string" && <a className="paragraph-anchor" href={`#${node.properties.id}`} tabIndex={-1} aria-hidden="true">¶</a>}
          {enabled && typeof speaker === "string" && (
            /* Real capitals at a reduced size rather than `all-small-caps`:
               Source Serif 4's Google build ships tnum but not smcp, so the
               browser would synthesise small caps by scaling the outlines down,
               and the thinned strokes are exactly what a dark ground loses
               first. Set at 0.82em with the tracking capitals need, which keeps
               the designed stroke weight. */
            <span className="mr-[0.4em] text-[0.82em] font-medium uppercase tracking-[0.11em] text-muted">
              {speaker}:
            </span>
          )}
          {children}
        </p>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="my-9 border-l border-[var(--rule-strong)] pl-4 text-[0.97em] not-italic text-muted sm:pl-6">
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
  const remarkPlugins = useMemo(() => speakers.length ? [passagePlugin, speakerPlugin(speakers)] : [passagePlugin], [speakers]);

  return (
    // Type size belongs to `.prose-body` in globals.css, which is where the
    // reader's text-size preference multiplies in.
    <div className="prose-body min-w-0 font-serif text-body">
      <ReactMarkdown components={components} remarkPlugins={remarkPlugins}>{markdown}</ReactMarkdown>
    </div>
  );
}
