import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  authors: [{ name: "DrHeavenly" }],
  creator: "DrHeavenly",
  title: {
    default: "Re:Zero Re:Translated",
    template: "%s · Re:Zero Re:Translated",
  },
  description:
    "An independent, unofficial fan project: a new English rendering of the Re:Zero web novel, translated and revised from the original Japanese.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below sets a custom property on <html> before React hydrates,
    // which the server did not render — the one legitimate use of this
    // attribute, and the standard way a pre-paint preference script is done.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The reader's text size has to be decided before the first paint, or
            the chapter is set at 100% for a frame and then resizes. This has to
            be a bare inline <script> in the head: `next/script`'s
            beforeInteractive queues inline code for the Next bootstrap, which
            runs after the first paint, so the flash it exists to prevent comes
            back. React logs a development-only notice about inline scripts in
            a component tree; it is expected, and this script is meant to run
            on the server-rendered document only. Kept in sync with
            `lib/readingPrefs.ts` ("rezero-text-zoom", 0.5–1.5). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var z=parseFloat(localStorage.getItem('rezero-text-zoom'));if(z>0)document.documentElement.style.setProperty('--text-zoom',String(Math.min(1.5,Math.max(0.5,z))))}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-body antialiased">
        <a
          href="#content"
          className="sr-only bg-inverse px-4 py-2 font-sans text-sm font-semibold text-inverse-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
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
