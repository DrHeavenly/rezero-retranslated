"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProgress, recordVisit, savePlace, setCompleted, useProgress, clearProgress, importProgress, type LastRead } from "@/lib/readingProgress";
import { ChapterTitle } from "@/components/Preferences";

export function VisitRecorder(entry: LastRead) {
  const { href, title, kindLabel, context, revision } = entry;
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let ready = false, cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const paragraphs = () => [...document.querySelectorAll<HTMLElement>("[data-passage]")];
    const topLine = () => (document.querySelector(".site-header")?.getBoundingClientRect().height || 68) + (document.querySelector(".reader-bar")?.getBoundingClientRect().height || 0) + 16;
    function capture() {
      if (!ready) return;
      const nodes = paragraphs();
      const line = topLine();
      let low = 0, high = nodes.length - 1;
      if (!nodes.length || nodes[0].getBoundingClientRect().top > innerHeight) return;
      while (low < high) {
        const middle = (low + high) >>> 1;
        if (nodes[middle].getBoundingClientRect().bottom < line) low = middle + 1;
        else high = middle;
      }
      const node = nodes[low];
      savePlace({ href, title, kindLabel, context, revision }, node.id, Math.max(0, line - node.getBoundingClientRect().top), low / Math.max(1, nodes.length - 1) * 100);
    }
    function schedule() { if (timer) clearTimeout(timer); timer = setTimeout(capture, 350); }
    const previous = getProgress().chapters[href];
    async function initialize() {
      await document.fonts.ready;
      if (cancelled) return;
      const resume = new URLSearchParams(location.search).has("resume");
      if (resume && previous?.paragraph) {
        const target = document.getElementById(previous.paragraph);
        if (target) window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + scrollY - topLine() + Math.min(previous.offset, target.offsetHeight - 1)), behavior: "instant" });
        else if (previous.revision !== revision) setNotice("This chapter has changed. Your previous passage is no longer here.");
      }
      recordVisit({ href, title, kindLabel, context, revision });
      ready = true;
      if (!location.hash || resume) capture();
    }
    void initialize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pagehide", capture);
    const visibility = () => { if (document.visibilityState === "hidden") capture(); };
    document.addEventListener("visibilitychange", visibility);
    return () => { capture(); cancelled = true; if (timer) clearTimeout(timer); window.removeEventListener("scroll", schedule); window.removeEventListener("pagehide", capture); document.removeEventListener("visibilitychange", visibility); };
  }, [href, title, kindLabel, context, revision]);
  return notice ? <p className="reader-notice" role="status">{notice}</p> : null;
}

export function ReadMark({ href }: { href: string }) {
  const record = useProgress().chapters[href];
  if (!record) return null;
  return <span className="read-mark">{record.status === "completed" ? "Read" : record.percent > 0 ? `${record.percent}%` : "Opened"}</span>;
}

export function ContinueLink({ entries = [], arc, button = false }: { entries?: LastRead[]; arc?: number; button?: boolean }) {
  const data = useProgress();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const available = entries.filter((entry) => arc === undefined || entry.href.startsWith(`/arc/${String(arc).padStart(2, "0")}/`));
  let last = data.lastHref ? available.find((entry) => entry.href === data.lastHref) : undefined;
  if (!last && arc !== undefined) last = available.filter((entry) => data.chapters[entry.href]).sort((a, b) => data.chapters[b.href].updatedAt - data.chapters[a.href].updatedAt)[0];
  if (!last || !hydrated) return null;
  const previous = data.chapters[last.href];
  if (previous?.status === "completed") {
    const next = available.slice(available.findIndex((entry) => entry.href === last!.href) + 1).find((entry) => data.chapters[entry.href]?.status !== "completed");
    if (!next) return null;
    last = next;
  }
  const record = data.chapters[last.href];
  const target = `${last.href}?resume=1${record?.paragraph ? `#${record.paragraph}` : ""}`;
  return <Link href={target} className={button ? "btn btn-ink resume-action" : "continue resume-action"}>
    <span>{button ? "Resume" : "Continue reading"}{record?.percent && record.status !== "completed" ? ` · ${record.percent}%` : ""}</span>
    {!button && <strong>{last.context}, {last.kindLabel}: <ChapterTitle title={last.title} fallback="Continue" /></strong>}
  </Link>;
}

export function CompletionButton(entry: LastRead) {
  const completed = useProgress().chapters[entry.href]?.status === "completed";
  return <button type="button" className="btn btn-line" aria-pressed={completed} onClick={() => setCompleted(entry, !completed)}>{completed ? "Completed ✓ · Mark unfinished" : "Mark chapter complete"}</button>;
}

export function ArcProgress({ hrefs }: { hrefs: string[] }) {
  const data = useProgress();
  const completed = hrefs.filter((href) => data.chapters[href]?.status === "completed").length;
  if (!completed) return null;
  return <span className="arc-progress">{completed} of {hrefs.length} read</span>;
}

export function ProgressTools() {
  const data = useProgress();
  const [message, setMessage] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(getProgress(), null, 2)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = "rezero-reading-progress.json"; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <details className="progress-tools"><summary>Reading history</summary><div className="utility-content">
    <p>{Object.values(data.chapters).filter((entry) => entry.status === "completed").length} chapters completed · Saved on this device</p>
    <div className="utility-actions"><button type="button" className="quiet-button" onClick={download}>Export progress</button>
      <label className="quiet-button file-label">Import progress<input type="file" accept="application/json,.json" onChange={async (event) => {
        const file = event.target.files?.[0]; if (!file) return;
        try { if (file.size > 3000000) throw new Error("Choose a progress file under 3 MB."); importProgress(await file.text()); setMessage("Progress imported."); } catch (error) { setMessage(error instanceof Error ? error.message : "Could not import this file."); } finally { event.target.value = ""; }
      }} /></label>
      <button type="button" className="quiet-button" onClick={() => { if (confirmClear) { clearProgress(); setMessage("Reading history cleared."); } setConfirmClear(!confirmClear); }}>{confirmClear ? "Confirm clear history" : "Clear history"}</button>
      {confirmClear && <button type="button" className="quiet-button" onClick={() => setConfirmClear(false)}>Cancel</button>}
    </div><p role="status">{message}</p>
  </div></details>;
}
