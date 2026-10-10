import Link from "next/link";
import Star from "@/components/art/Star";

export default function EmptyCollection({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <main className="shell empty-page">
      <section>
        <Star className="empty-art" />
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">Browse the library <span className="arrow" aria-hidden="true">→</span></Link>
          <Link href="/about" className="btn btn-ghost">About the project</Link>
        </div>
      </section>
    </main>
  );
}
