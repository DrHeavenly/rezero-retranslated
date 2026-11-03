import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { PreferenceSync } from "@/components/Preferences";
import { OfflineRegistration } from "@/components/OfflineReading";
import { SITE_URL, SITE_NAME } from "@/lib/site";


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "DrHeavenly" }],
  creator: "DrHeavenly",
  title: {
    default: "Re:Zero Re:Translated",
    template: "%s · Re:Zero Re:Translated",
  },
  description:
    "An unofficial English translation of Tappei Nagatsuki’s Re:Zero web novel.",
  openGraph: { type: "website", siteName: SITE_NAME, title: SITE_NAME, description: "Read the Re:Zero web novel in English.", locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: "Read the Re:Zero web novel in English." },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/fonts/reader-fonts.css" />
        <meta name="theme-color" content="#e9ece5" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#141826" media="(prefers-color-scheme: dark)" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var r=document.documentElement,t=localStorage.getItem('rezero-theme');r.dataset.theme=['light','dark','warm'].includes(t)?t:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');r.dataset.hideTitles=String(localStorage.getItem('rezero-hide-titles')==='true');r.dataset.readingFont=localStorage.getItem('rezero-font')==='sans'?'sans':'serif';var z=parseFloat(localStorage.getItem('rezero-text-zoom'));if(z>0)r.style.setProperty('--text-zoom',String(Math.min(2,Math.max(.8,z))));var s=Number(localStorage.getItem('rezero-line-height'));if([1.5,1.72,2].includes(s))r.style.setProperty('--reading-line-height',String(s));var w=Number(localStorage.getItem('rezero-width'));if([34,42,50].includes(w))r.style.setProperty('--reading-width',w+'rem')}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-body antialiased">
        <PreferenceSync />
        <OfflineRegistration />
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
