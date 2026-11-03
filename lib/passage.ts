/** Content-derived paragraph anchors survive edits to other paragraphs. */
export function passageHash(text: string): string {
  let hash = 2166136261;
  for (const char of text.normalize("NFC").replace(/\s+/g, " ").trim()) {
    hash ^= char.codePointAt(0)!;
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}
