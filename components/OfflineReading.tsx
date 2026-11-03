"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useHideTitles } from "@/lib/readingPrefs";

const LIBRARY_CACHE = "rezero-library-v1";
interface SavedArc { arc: number; name: string; version: string; count: number; savedAt: string; cacheName: string }

async function savedArcs(): Promise<SavedArc[]> {
  if (!("caches" in window)) return [];
  const cache = await caches.open(LIBRARY_CACHE);
  const requests = await cache.keys();
  const entries = await Promise.all(requests.map(async (request) => (await cache.match(request))?.json().catch(() => null)));
  return entries.filter((entry): entry is SavedArc => entry && Number.isInteger(entry.arc) && /^rezero-arc-/.test(entry.cacheName)).sort((a, b) => a.arc - b.arc);
}

export function OfflineRegistration() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    if ("serviceWorker" in navigator && window.isSecureContext) void navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {});
    const update = () => setOffline(!navigator.onLine);
    update(); window.addEventListener("online", update); window.addEventListener("offline", update);
    // An offline click must request a saved HTML document, rather than a missing RSC response.
    const navigate = (event: MouseEvent) => {
      if (navigator.onLine || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.download || link.origin !== location.origin || link.pathname === location.pathname && link.hash) return;
      event.preventDefault(); event.stopPropagation(); location.assign(link.href);
    };
    document.addEventListener("click", navigate, true);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); document.removeEventListener("click", navigate, true); };
  }, []);
  return offline ? <div className="offline-status" role="status">Offline · <Link href="/offline">Saved chapters</Link></div> : null;
}

export function ArcDownloads({ arc, name, version, paths, count }: { arc: number; name: string; version: string; paths: string[]; count: number }) {
  const hidden = useHideTitles();
  const [supported, setSupported] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => { setSupported("serviceWorker" in navigator && "caches" in window && window.isSecureContext); void savedArcs().then((arcs) => setSaved(arcs.some((entry) => entry.arc === arc && entry.version === version))).catch(() => {}); }, [arc, version]);
  async function save() {
    setBusy(true); setMessage("Preparing offline reading…");
    try {
      await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
      let readyTimeout: ReturnType<typeof setTimeout> | undefined;
      const registration = await Promise.race([navigator.serviceWorker.ready, new Promise<never>((_, reject) => { readyTimeout = setTimeout(() => reject(new Error("Offline reading could not start. Please try again.")), 15000); })]).finally(() => clearTimeout(readyTimeout));
      if (!registration.active) throw new Error("Offline reading is not ready yet. Please try again.");
      const channel = new MessageChannel();
      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(() => { channel.port1.close(); reject(new Error("Saving took too long. Please try again.")); }, 180000);
        channel.port1.onmessage = (event) => {
          if (event.data.type === "progress") setMessage(`Saving ${event.data.done} of ${event.data.total} pages…`);
          if (event.data.type === "done" || event.data.type === "error") { clearTimeout(timeout); channel.port1.close(); event.data.type === "done" ? resolve() : reject(new Error(event.data.message)); }
        };
        registration.active!.postMessage({ type: "save-arc", arc, name, version, paths, count }, [channel.port2]);
      });
      setSaved(true); setMessage("Saved for offline reading.");
    } catch (error) { setMessage(error instanceof TypeError ? "Could not save the arc. Check your connection and try again." : error instanceof Error ? error.message : "Could not save this arc."); } finally { setBusy(false); }
  }
  return <div className="arc-downloads"><div className="utility-actions"><a className="quiet-button" href={`/arc/${String(arc).padStart(2, "0")}/epub/${hidden ? "numbered" : "full"}`} download>Download EPUB ↓</a><button type="button" className="quiet-button" disabled={!supported || busy} onClick={save}>{busy ? "Saving…" : saved ? "Refresh offline copy" : "Save arc offline"}</button><Link className="quiet-button" href="/offline">Offline library</Link></div><p role="status" className="utility-status">{message}</p></div>;
}

export function OfflineLibrary() {
  const [arcs, setArcs] = useState<SavedArc[]>([]);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => { void savedArcs().then(setArcs).catch(() => setMessage("Offline storage is unavailable in this browser.")).finally(() => setReady(true)); }, []);
  return <div className="offline-library">{!ready ? <p role="status">Checking saved arcs…</p> : arcs.length ? <ul>{arcs.map((arc) => <li key={arc.arc}><div><Link href={`/arc/${String(arc.arc).padStart(2, "0")}`}>Arc {arc.arc}</Link><p>{arc.count} chapters saved</p></div><button type="button" className="quiet-button" onClick={async () => {
    try { await caches.delete(arc.cacheName); const cache = await caches.open(LIBRARY_CACHE); await cache.delete(`/offline/arc/${arc.arc}`); setArcs(await savedArcs()); setMessage(`Arc ${arc.arc} removed from offline storage.`); } catch { setMessage("Could not remove this offline copy."); }
  }}>Remove download</button></li>)}</ul> : <p>No arcs saved yet. Open an arc and choose “Save arc offline.”</p>}<p role="status" className="utility-status">{message}</p></div>;
}
