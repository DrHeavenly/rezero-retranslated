"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CloseIcon } from "@/components/icons";
import type { LastRead } from "@/lib/readingProgress";
import { REPORT_FIELD_MAX, type PassageReportData } from "@/lib/report";
import { SITE_ORIGIN } from "@/lib/site";

interface Passage { text: string; paragraph?: string }

/** Sends a report to `/api/report`. If that fails, the reader still gets the text to copy. `version` identifies the published file. */
export default function PassageReport({ href, title, kindLabel, context, version }: LastRead & { version: string }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const lastSelection = useRef<Passage | null>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const [selection, setSelection] = useState<Passage | null>(null);
  const [passage, setPassage] = useState("");
  const [paragraph, setParagraph] = useState<string>();
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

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
    if (status === "failed") {
      output.current?.focus();
      output.current?.select();
    }
  }, [status]);

  function openReport() {
    setPassage(lastSelection.current?.text.slice(0, REPORT_FIELD_MAX) ?? "");
    setParagraph(lastSelection.current?.paragraph);
    setNote("");
    setStatus("idle");
    setSelection(null);
    dialog.current?.showModal();
  }

  const url = `${SITE_ORIGIN}${href}${paragraph ? `#${paragraph}` : ""}`;
  const report = `${context}, ${kindLabel}: ${title}\n${url}\n\nPassage:\n${passage.trim()}\n\nIssue:\n${note.trim()}`;

  async function sendReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const data: PassageReportData = { page: href, title: `${context}, ${kindLabel}: ${title}`, version, paragraph, passage, note };
    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: trap.current?.value }),
        signal: AbortSignal.timeout(15_000),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button ref={trigger} type="button" className="after-link" aria-haspopup="dialog" onPointerDown={(event) => event.preventDefault()} onClick={openReport}>Report a passage</button>
      {selection && <button type="button" className="passage-report-selection" aria-haspopup="dialog" onPointerDown={(event) => event.preventDefault()} onClick={openReport}>Report passage</button>}
      <dialog ref={dialog} className="passage-dialog" aria-labelledby={`${id}-title`} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <form onSubmit={sendReport}>
          <div className="passage-dialog-head">
            <h2 id={`${id}-title`}>Report a passage</h2>
            <button type="button" className="icon-btn" aria-label="Close report" onClick={() => dialog.current?.close()}><CloseIcon /></button>
          </div>
          <div className="report-field">
            <label htmlFor={`${id}-passage`}>Passage</label>
            <textarea id={`${id}-passage`} required maxLength={REPORT_FIELD_MAX} value={passage} onChange={(event) => { setPassage(event.target.value); setStatus("idle"); }} />
          </div>
          <div className="report-field">
            <label htmlFor={`${id}-note`}>What needs correcting? <span className="quiet">(optional)</span></label>
            <textarea id={`${id}-note`} maxLength={REPORT_FIELD_MAX} value={note} onChange={(event) => { setNote(event.target.value); setStatus("idle"); }} />
          </div>
          <input ref={trap} className="sr-only" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="passage-dialog-actions">
            <button type="submit" className="btn" disabled={status === "sending" || status === "sent"}>{status === "sending" ? "Sending…" : "Send report"}</button>
            <span role="status">{status === "sent" ? "Sent" : status === "failed" ? "Not sent. Try again, or copy the report below." : ""}</span>
          </div>
          {status === "failed" && <textarea ref={output} className="passage-report-output" aria-label="Report to copy" readOnly value={report} />}
        </form>
      </dialog>
    </>
  );
}
