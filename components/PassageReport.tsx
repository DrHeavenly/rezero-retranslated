"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CloseIcon } from "@/components/icons";
import type { LastRead } from "@/lib/readingProgress";
import { SITE_ORIGIN } from "@/lib/site";

interface Passage { text: string; paragraph?: string }

/** Copies a report locally. There is no submission endpoint or repository link. */
export default function PassageReport({ href, title, kindLabel, context }: LastRead) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const lastSelection = useRef<Passage | null>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const [selection, setSelection] = useState<Passage | null>(null);
  const [passage, setPassage] = useState("");
  const [paragraph, setParagraph] = useState<string>();
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "manual">("idle");

  useEffect(() => {
    lastSelection.current = null;
    setSelection(null);
    const onSelection = () => {
      if (dialog.current?.open) return;
      const selected = window.getSelection();
      const range = selected?.rangeCount ? selected.getRangeAt(0) : null;
      const prose = trigger.current?.closest(".reader")?.querySelector(".prose-body");
      if (!range || !prose?.contains(range.startContainer) || !prose.contains(range.endContainer) || !selected?.toString().trim()) {
        if (selected?.toString().trim()) lastSelection.current = null;
        setSelection(null);
        return;
      }
      const start = range.startContainer.nodeType === Node.ELEMENT_NODE ? range.startContainer as Element : range.startContainer.parentElement;
      const value = { text: selected.toString().trim(), paragraph: start?.closest("p[id]")?.id };
      lastSelection.current = value;
      setSelection(value);
    };
    document.addEventListener("selectionchange", onSelection);
    const currentDialog = dialog.current;
    return () => {
      currentDialog?.close();
      document.removeEventListener("selectionchange", onSelection);
    };
  }, []);

  useEffect(() => {
    if (status === "manual") {
      output.current?.focus();
      output.current?.select();
    }
  }, [status]);

  function openReport() {
    setPassage(lastSelection.current?.text ?? "");
    setParagraph(lastSelection.current?.paragraph);
    setNote("");
    setStatus("idle");
    setSelection(null);
    dialog.current?.showModal();
  }

  const url = `${SITE_ORIGIN}${href}${paragraph ? `#${paragraph}` : ""}`;
  const report = `${context}, ${kindLabel}: ${title}\n${url}\n\nPassage:\n${passage.trim()}\n\nIssue:\n${note.trim()}`;

  async function copyReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(report);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <button ref={trigger} type="button" className="after-link" aria-haspopup="dialog" onPointerDown={(event) => event.preventDefault()} onClick={openReport}>Report a passage</button>
      {selection && <button type="button" className="passage-report-selection" aria-haspopup="dialog" onPointerDown={(event) => event.preventDefault()} onClick={openReport}>Report passage</button>}
      <dialog ref={dialog} className="passage-dialog" aria-labelledby={`${id}-title`} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <form onSubmit={copyReport}>
          <div className="passage-dialog-head">
            <h2 id={`${id}-title`}>Report a passage</h2>
            <button type="button" className="icon-btn" aria-label="Close report" onClick={() => dialog.current?.close()}><CloseIcon /></button>
          </div>
          <div className="report-field">
            <label htmlFor={`${id}-passage`}>Passage</label>
            <textarea id={`${id}-passage`} required value={passage} onChange={(event) => { setPassage(event.target.value); setStatus("idle"); }} />
          </div>
          <div className="report-field">
            <label htmlFor={`${id}-note`}>What needs correcting? <span className="quiet">(optional)</span></label>
            <textarea id={`${id}-note`} value={note} onChange={(event) => { setNote(event.target.value); setStatus("idle"); }} />
          </div>
          <div className="passage-dialog-actions">
            <button type="submit" className="btn" disabled={status === "copying"}>{status === "copying" ? "Copying…" : "Copy report"}</button>
            <span role="status">{status === "copied" ? "Copied" : status === "manual" ? "Copy the report below." : ""}</span>
          </div>
          {status === "manual" && <textarea ref={output} className="passage-report-output" aria-label="Report to copy" readOnly value={report} />}
        </form>
      </dialog>
    </>
  );
}
