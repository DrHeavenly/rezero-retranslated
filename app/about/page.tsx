import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "An independent English translation of the Re:Zero web novel.",
};

export default function AboutPage() {
  return (
    <main className="measure page">
      <h1 className="sr-only">About</h1>
      <p className="page-lede">Re:Zero Re:Translated is an independent English translation of Tappei Nagatsuki’s web novel. It is an unofficial fan project, unaffiliated with the author or publishers.</p>
      <p className="page-lede">AI models translated it directly from the Japanese, and every line was checked against the original at least twice. <Link className="text-link" href="/about/translation">See how</Link></p>
    </main>
  );
}
