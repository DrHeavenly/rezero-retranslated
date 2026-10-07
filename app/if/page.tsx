import Link from "next/link";
import { getIfStories } from "@/lib/ifStories";
import EmptyCollection from "@/components/EmptyCollection";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "IF Routes" };
export default function IfPage() {
  const stories = getIfStories();
  if (!stories.length) return <EmptyCollection label="IF routes" title="Other paths, still to come." description="No alternate-route translations are published in this edition yet." />;
  return <main className="page-shell collection-page"><p className="eyebrow">Alternate stories</p><h1>IF routes</h1><ul className="collection-grid">{stories.map(s=><li key={s.story}><Link className="collection-card glass" href={`/if/${s.story}`}><span className="eyebrow">{s.label}</span><h2>{s.title}</h2></Link></li>)}</ul></main>;
}
