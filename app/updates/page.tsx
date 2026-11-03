import Link from "next/link";
import type { Metadata } from "next";
import { getUpdates, updateTitle, formatDate } from "@/lib/updates";

export const metadata: Metadata = { title: "Updates", description: "New chapters and revisions to Re:Zero Re:Translated.", alternates: { canonical: "/updates" } };

export default function UpdatesPage() {
  return <main className="shell page updates-page"><div className="section-heading"><h1>Updates</h1><a className="quiet-button" href="/feed.xml">RSS feed ↗</a></div><ol className="release-list">{getUpdates().map((event) => <li key={event.id} id={event.id}>
    <time dateTime={event.date}>{formatDate(event.date)}</time><div><h2>{updateTitle(event)}</h2><details><summary>View chapters</summary><div className="release-chapters">{event.chapters.map((chapter) => <Link href={chapter.href} key={chapter.href}>{chapter.label}</Link>)}</div></details></div>
  </li>)}</ol></main>;
}
