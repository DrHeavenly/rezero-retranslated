import Link from "next/link";

export default function EmptyCollection({ label, title, description }: { label: string; title: string; description: string }) {
  return <main className="page-shell empty-page"><section className="empty-card glass"><span className="empty-mark" aria-hidden="true">✧</span><p className="eyebrow">{label}</p><h1>{title}</h1><p>{description}</p><Link href="/about" className="button-primary">About the project <span aria-hidden="true">↗</span></Link></section></main>;
}
