import type { Metadata } from "next";
import { Literata, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from "@/lib/site";

// Self-hosted at build time. Literata for English, a variable face with its
// optical-size axis; Shippori Mincho for Japanese, not preloaded because the
// Japanese glyphs arrive in unicode-range slices only where a page uses them.
const literata = Literata({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], axes: ["opsz"], display: "swap", variable: "--font-literata" });
const shippori = Shippori_Mincho({ subsets: ["latin"], weight: ["500", "600"], display: "swap", preload: false, variable: "--font-shippori" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

/* Applies saved reading preferences before the first paint: text size, theme
   (with the browser chrome colour to match) and Dialogue Attribution. Keep the theme
   colours in step with THEME_COLOR in lib/readingPrefs.ts. */
const PREPAINT =
  "try{var d=document.documentElement,s=localStorage,z=parseFloat(s.getItem('rezero-text-zoom'));" +
  "if(z>0)d.style.setProperty('--text-zoom',String(Math.min(1.5,Math.max(0.5,z))));" +
  "var t=s.getItem('rezero-theme'),c={light:'#f6f4ee',sepia:'#f1e7d3'}[t];" +
  "if(c){d.dataset.theme=t;var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.content=c}" +
  "if(s.getItem('rezero-dialogue-assist')==='true')d.setAttribute('data-dialogue-attribution','')}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${literata.variable} ${shippori.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){var w=r.active||r.waiting||r.installing;if(new URL(r.scope).pathname==='/'&&w&&new URL(w.scriptURL).pathname==='/sw.js')r.update().catch(function(){})})}).catch(function(){})}" }} />
        <meta name="theme-color" content="#141826" />
        <script dangerouslySetInnerHTML={{ __html: PREPAINT }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-body antialiased">
        <a
          href="#content"
          className="sr-only rounded bg-inverse px-4 py-2 font-sans text-sm font-semibold text-inverse-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <div id="content" className="flex-1">
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
