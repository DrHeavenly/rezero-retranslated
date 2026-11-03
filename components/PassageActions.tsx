"use client";

import { useEffect, useRef, useState } from "react";
import { absoluteUrl, COMMUNITY_URL } from "@/lib/site";

async function copy(text: string) {
  if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return; }
  const field = document.createElement("textarea"); field.value = text; field.style.position = "fixed"; field.style.opacity = "0"; document.body.append(field); field.select();
  const copied = document.execCommand("copy"); field.remove(); if (!copied) throw new Error("Copy is unavailable. Select and copy the report below.");
}

export default function PassageActions({ href, label, revision }: { href: string; label: string; revision: string }) {
  const [message, setMessage] = useState("");
  const [report, setReport] = useState("");
  const selectedPassage = useRef<{ text: string; link: string } | null>(null);
  useEffect(() => {
    selectedPassage.current = null;
    function rememberSelection() {
      const selection = window.getSelection();
      if (!selection?.rangeCount || !selection.toString().trim()) return;
      const start = selection.getRangeAt(0).startContainer;
      const element = start.nodeType === Node.ELEMENT_NODE ? start as Element : start.parentElement;
      const paragraph = element?.closest<HTMLElement>("[data-passage]");
      if (paragraph) selectedPassage.current = { text: selection.toString().trim(), link: absoluteUrl(`${href}#${paragraph.id}`) };
    }
    document.addEventListener("selectionchange", rememberSelection);
    return () => document.removeEventListener("selectionchange", rememberSelection);
  }, [href]);
  function passage() {
    const selection = window.getSelection();
    const start = selection?.rangeCount ? selection.getRangeAt(0).startContainer : null;
    const selectedNode = (start?.nodeType === Node.ELEMENT_NODE ? start as Element : start?.parentElement)?.closest<HTMLElement>("[data-passage]");
    if (selectedNode && selection?.toString().trim()) return { text: selection.toString().trim(), link: absoluteUrl(`${href}#${selectedNode.id}`) };
    if (selectedPassage.current) return selectedPassage.current;
    const hashNode = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const nodes = [...document.querySelectorAll<HTMLElement>("[data-passage]")];
    const current = hashNode || nodes.find((node) => node.getBoundingClientRect().bottom > 120) || nodes.at(-1);
    const paragraph = current?.matches("[data-passage]") ? current : null;
    const clone = paragraph?.cloneNode(true) as HTMLElement | undefined;
    clone?.querySelector(".paragraph-anchor")?.remove();
    return { text: clone?.textContent || "", link: absoluteUrl(`${href}${paragraph ? `#${paragraph.id}` : ""}`) };
  }
  return <div className="passage-actions"><div className="utility-actions">
    <button type="button" className="quiet-button" onClick={async () => { const selected = passage(); try { await copy(selected.link); setMessage("Passage link copied."); } catch { setReport(selected.link); setMessage("Select and copy the link below."); } }}>Copy passage link</button>
    <button type="button" className="quiet-button" onClick={async () => {
      const selected = passage(); const text = `${label}\n${selected.link}\nVersion: ${revision}\n\nPassage:\n${selected.text.slice(0, 5000)}\n\nIssue or suggested correction:\n`;
      setReport(text); try { await copy(text); setMessage("Issue report copied. Nothing has been sent."); } catch { setMessage("Select and copy the report below."); }
    }}>Copy issue report</button>
    <a className="quiet-button" href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Re:Zero community ↗</a>
  </div><p role="status" className="utility-status">{message}</p>{report && <details className="copied-report"><summary>Copied text</summary><textarea aria-label="Issue report or passage link" readOnly value={report} rows={8} /></details>}</div>;
}
