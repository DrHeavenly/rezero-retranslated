import { createHash } from "node:crypto";
import { japaneseFont } from "@/lib/japaneseFont";

/** A chapter's title in the original, with just the characters it needs (lib/japaneseFont.ts). */
export default async function JapaneseTitle({ children }: { children: string }) {
  const family = `ja-${createHash("sha256").update(children).digest("hex").slice(0, 10)}`;
  return (
    <>
      <style>{`@font-face{font-family:"${family}";src:url(${await japaneseFont(children)}) format("woff2")}`}</style>
      <p className="reader-ja" lang="ja" style={{ fontFamily: `"${family}", var(--font-ja)` }}>{children}</p>
    </>
  );
}
