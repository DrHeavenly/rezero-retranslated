import Link from "next/link";
import { SOURCE_WORK_URL } from "@/lib/source";
import { getIfStories } from "@/lib/ifStories";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>Re:Zero is written by Tappei Nagatsuki. The original belongs to the author and his publishers.</p>
        <nav aria-label="Footer">
          <ul>
            <li><Link href="/">Library</Link></li>
            {getIfStories().length > 0 && <li><Link href="/if">IF routes</Link></li>}
            <li><Link href="/about">About</Link></li>
            <li><a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">The Japanese original<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
