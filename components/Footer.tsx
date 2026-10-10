import Link from "next/link";
import { SOURCE_WORK_URL } from "@/lib/source";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>Re:Zero Re:Translated is an unofficial fan translation by DrHeavenly. Re:Zero is written by Tappei Nagatsuki, and the original belongs to him and his publishers.</p>
        <nav aria-label="Footer">
          <ul>
            <li><Link href="/">Library</Link></li>
            <li><Link href="/if">IF routes</Link></li>
            <li><Link href="/compare">Comparisons</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">The Japanese original<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
