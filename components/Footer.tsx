import Link from "next/link";
import Star from "@/components/art/Star";
import { SOURCE_WORK_URL } from "@/lib/source";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link href="/" className="wordmark"><Star className="wordmark-star" /><span className="wordmark-text">Re:Zero<em>Re:Translated</em></span></Link>
          <p>An independent, unofficial English edition of the Re:Zero web novel, checked line by line against the original Japanese.</p>
        </div>
        <nav className="footer-col" aria-labelledby="footer-read">
          <h2 id="footer-read">Read</h2>
          <ul><li><Link href="/">Main story</Link></li><li><Link href="/if">IF routes</Link></li><li><Link href="/compare">Comparisons</Link></li></ul>
        </nav>
        <nav className="footer-col" aria-labelledby="footer-project">
          <h2 id="footer-project">Project</h2>
          <ul><li><Link href="/about">About this edition</Link></li><li><a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Japanese source ↗<span className="sr-only"> (opens in a new tab)</span></a></li><li><a href="https://www.youtube.com/@DrHeavenly" target="_blank" rel="me noopener noreferrer">DrHeavenly on YouTube ↗<span className="sr-only"> (opens in a new tab)</span></a></li></ul>
        </nav>
      </div>
      <div className="shell footer-legal">
        <p>Original work by Tappei Nagatsuki. Unofficial and unaffiliated with any official release; all rights to the original belong to the author and publishers.</p>
        <p>A fan project by DrHeavenly.</p>
      </div>
    </footer>
  );
}
