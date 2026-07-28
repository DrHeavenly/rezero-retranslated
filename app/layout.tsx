import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: {
    default: "Re:Zero Re:Translated",
    template: "%s · Re:Zero Re:Translated",
  },
  description:
    "An independent, unofficial fan project: the Re:Zero web novel AI-translated from the original Japanese and restructured into natural English prose.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#161514] font-sans text-stone-300 antialiased">
        <a
          href="#content"
          className="sr-only rounded-md bg-stone-100 px-4 py-2 font-sans text-sm font-semibold text-stone-900 focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <div id="content">{children}</div>
      </body>
    </html>
  );
}
