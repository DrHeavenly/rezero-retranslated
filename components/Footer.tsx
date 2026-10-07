import Link from "next/link";
import { SOURCE_WORK_URL } from "@/lib/source";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top"><Link href="/about" className="footer-brand">✧ Re:Zero Re:Translated</Link><span>An independent fan project.</span></div>
      <div className="footer-bottom"><p>Original work by Tappei Nagatsuki. Unofficial and unaffiliated with any official release.<br/>All rights to the original work belong to the author and its publishers.</p><nav aria-label="Project links"><Link href="/about">Project info</Link><a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Japanese source <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></nav></div>
    </footer>
  );
}
