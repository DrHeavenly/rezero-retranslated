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
    "An independent, unofficial English translation of the Re:Zero web novel, with a fresh review against the original Japanese.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="theme-color" content="#f6f3ed" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0e0f16" media="(prefers-color-scheme: dark)" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('rezero-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');var z=parseFloat(localStorage.getItem('rezero-text-zoom'));if(z>0)document.documentElement.style.setProperty('--text-zoom',String(Math.min(1.5,Math.max(0.5,z))))}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-body antialiased">
        <a
          href="#content"
          className="sr-only rounded-full bg-inverse px-4 py-2 font-sans text-sm font-semibold text-inverse-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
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
