import Link from "next/link";
import Genko from "@/components/Genko";

/* An empty page says what belongs here and where to go instead. The square of
   manuscript paper beside it carries one plain word for the page in Japanese. */
const MARKS: Record<string, string> = {
  if: "もしも", // "what if"
  compare: "比較", // "comparison"
  missing: "白紙", // "a blank page"
};

export default function EmptyCollection({ mark, title, description }: { mark: keyof typeof MARKS; title: string; description: string }) {
  return (
    <main className="shell empty">
      <Genko text={MARKS[mark]} cell={64} />
      <section>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-ink">Go to the library</Link>
        </div>
      </section>
    </main>
  );
}
