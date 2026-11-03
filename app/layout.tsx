import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";


export const metadata: Metadata = {
  title: {
    default: "Re:Zero Re:Translated",
    template: "%s · Re:Zero Re:Translated",
  },
  description:
    "An unofficial English translation of the Re:Zero web novel, made from the Japanese and checked against it.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){var w=r.active||r.waiting||r.installing;if(new URL(r.scope).pathname==='/'&&w&&new URL(w.scriptURL).pathname==='/sw.js')r.update().catch(function(){})})}).catch(function(){})}" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..500&family=Shippori+Mincho:wght@500;600&display=swap" />
        <meta name="theme-color" content="#e9ece5" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#141826" media="(prefers-color-scheme: dark)" />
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
