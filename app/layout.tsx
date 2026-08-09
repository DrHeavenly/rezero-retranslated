import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  authors: [{ name: "DrHeavenly" }],
  creator: "DrHeavenly",
  title: {
    default: "Re:Zero Re:Translated",
    template: "%s · Re:Zero Re:Translated",
  },
  description:
    "An independent, unofficial fan project: an AI-translated, AI-revised, machine-verified translation of the Re:Zero web novel from the original Japanese.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[#161514] font-sans text-stone-300 antialiased">
        <a
          href="#content"
          className="sr-only bg-stone-100 px-4 py-2 font-sans text-sm font-semibold text-stone-900 focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <div id="content">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
