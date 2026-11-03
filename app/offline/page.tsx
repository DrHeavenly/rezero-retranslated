import Link from "next/link";
import type { Metadata } from "next";
import { OfflineLibrary } from "@/components/OfflineReading";
import { ProgressTools } from "@/components/ReadingProgress";

export const metadata: Metadata = { title: "Offline library", robots: { index: false, follow: true } };

export default function OfflinePage() {
  return <main className="shell page offline-page"><h1>Offline library</h1><p className="page-lede">Your downloaded arcs, saved on this device.</p><OfflineLibrary /><div className="utility-actions"><Link className="quiet-button" href="/">Back to the library →</Link></div><ProgressTools /></main>;
}
