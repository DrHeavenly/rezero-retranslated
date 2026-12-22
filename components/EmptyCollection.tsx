import Link from "next/link";
import { coverFont } from "@/components/ArcCover";

/* An empty page says what belongs here and where to go instead, beside one plain
   word for the page in Japanese. */
const MARKS: Record<string, string> = {
  if: "もしも", // "what if"
  missing: "白紙", // "a blank page"
};

export default function EmptyCollection({ mark, title, description }: { mark: keyof typeof MARKS; title: string; description: string }) {
  return (
    <main className="shell empty">
      <span className={`empty-mark ${coverFont.className}`} lang="ja" aria-hidden="true">{MARKS[mark]}</span>
      <section>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link href="/" className="btn">Go to the library</Link>
      </section>
    </main>
  );
}
