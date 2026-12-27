import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from "@/lib/site";

// Cut down to what the site draws by tools/build_fonts.mjs. Literata comes in two
// optical sizes: one for reading, one for large titles. The italics load only when
// a page uses them. The Japanese faces live with what they set: components/Cover.tsx
// and lib/japaneseFont.ts.
const literata = localFont({ src: "./fonts/literata-text.woff2", weight: "400 600", display: "swap", adjustFontFallback: "Times New Roman", variable: "--font-literata" });
const literataItalic = localFont({ src: "./fonts/literata-text-italic.woff2", weight: "400", style: "italic", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-literata-italic" });
const display = localFont({ src: "./fonts/literata-display.woff2", weight: "500", display: "swap", adjustFontFallback: "Times New Roman", variable: "--font-literata-display" });
const sans = localFont({ src: "./fonts/source-sans.woff2", weight: "400 500", display: "swap", adjustFontFallback: "Arial", variable: "--font-source-sans" });
const sansItalic = localFont({ src: "./fonts/source-sans-italic.woff2", weight: "400", style: "italic", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-source-sans-italic" });
// The covers' font again, for the word on an empty page. Shared with components/Cover.tsx it would preload everywhere, as every page carries the not-found page.
const mark = localFont({ src: "./fonts/shippori-covers.woff2", weight: "600", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-mark" });
// Small capitals for the speakers' names in Dialogue Attribution; loaded only when a reader turns it on.
const caps = localFont({ src: "./fonts/literata-caps.woff2", weight: "500", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-literata-caps" });
const sansCaps = localFont({ src: "./fonts/source-sans-caps.woff2", weight: "500", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-source-sans-caps" });
const fontVariables = [literata, literataItalic, display, sans, sansItalic, mark, caps, sansCaps].map((font) => font.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: SITE_NAME,
    template: `%s – ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

/* Applies saved reading preferences before the first paint: text size, typeface,
   theme (with the browser chrome colour to match) and Dialogue Attribution. Also
   notes whether there is a chapter to continue, so the homepage doesn't flash
   its first-visit button. Keep the theme colours in step with THEME_COLOR in
   lib/readingPrefs.ts. */
const PREPAINT =
  "try{var d=document.documentElement,s=localStorage,z=parseFloat(s.getItem('rezero-text-zoom'));" +
  "if(z>0)d.style.setProperty('--text-zoom',String(Math.min(1.5,Math.max(0.5,z))));" +
  "var t=s.getItem('rezero-theme'),c={light:'#f8f8fb',sepia:'#f4ecdb',dark:'#1d1c25'}[t];" +
  "if(c){d.dataset.theme=t;document.querySelectorAll('meta[name=\"theme-color\"]').forEach(function(m){m.content=c})}" +
  "if(s.getItem('rezero-face')==='sans')d.dataset.face='sans';" +
  "if(s.getItem('rezero-last-read'))d.setAttribute('data-returning','');" +
  "if(s.getItem('rezero-dialogue-assist')==='true')d.setAttribute('data-dialogue-attribution','')}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontVariables} suppressHydrationWarning>
      <head>
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f8f8fb" suppressHydrationWarning />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1d1c25" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: PREPAINT }} />
      </head>
      <body>
        <a href="#content" className="skip-link">Skip to content</a>
        <Header />
        <div id="content">
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
