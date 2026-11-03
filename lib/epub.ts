import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { arcVersion, type ArcSummary } from "@/lib/chapters";
import { absoluteUrl, escapeXml, SITE_NAME } from "@/lib/site";

const crcTable = Array.from({ length: 256 }, (_, number) => {
  let value = number; for (let i = 0; i < 8; i++) value = value & 1 ? 0xedb88320 ^ value >>> 1 : value >>> 1; return value >>> 0;
});
const markdown = unified().use(remarkParse).use(remarkRehype).use(rehypeStringify, { closeSelfClosing: true });
function crc32(data: Buffer) { let crc = 0xffffffff; for (const byte of data) crc = crcTable[(crc ^ byte) & 255] ^ crc >>> 8; return (crc ^ 0xffffffff) >>> 0; }

/** Stored ZIP entries keep the EPUB mimetype first and uncompressed. */
export function zipFiles(files: { name: string; text: string }[]): Buffer {
  const local: Buffer[] = [], central: Buffer[] = [];
  let offset = 0;
  for (const file of files) {
    const name = Buffer.from(file.name), bytes = Buffer.from(file.text), crc = crc32(bytes);
    const header = Buffer.alloc(30); header.writeUInt32LE(0x04034b50); header.writeUInt16LE(20, 4); header.writeUInt16LE(0x800, 6); header.writeUInt16LE(33, 12); header.writeUInt32LE(crc, 14); header.writeUInt32LE(bytes.length, 18); header.writeUInt32LE(bytes.length, 22); header.writeUInt16LE(name.length, 26);
    local.push(header, name, bytes);
    const index = Buffer.alloc(46); index.writeUInt32LE(0x02014b50); index.writeUInt16LE(20, 4); index.writeUInt16LE(20, 6); index.writeUInt16LE(0x800, 8); index.writeUInt16LE(33, 14); index.writeUInt32LE(crc, 16); index.writeUInt32LE(bytes.length, 20); index.writeUInt32LE(bytes.length, 24); index.writeUInt16LE(name.length, 28); index.writeUInt32LE(offset, 42);
    central.push(index, name); offset += header.length + name.length + bytes.length;
  }
  const directory = Buffer.concat(central); const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, directory, end]);
}

export function makeEpub(arc: ArcSummary, numbered = false): Buffer {
  const version = arcVersion(arc);
  const title = `Re:Zero · Arc ${arc.arc}${!numbered && arc.name ? `: ${arc.name}` : ""}`;
  const dates = arc.entries.flatMap((entry) => [entry.publishedAt, entry.revisedAt]).filter((date): date is string => !!date).sort();
  const modified = new Date(dates.at(-1) || "2026-10-15").toISOString().replace(/\.\d{3}Z$/, "Z");
  const wrap = (name: string, content: string) => `<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en"><head><title>${escapeXml(name)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head><body>${content}</body></html>`;
  const chapters = arc.entries.map((entry) => ({ name: `${entry.slug}.xhtml`, text: wrap(numbered ? entry.kindLabel : entry.heading, `<h1>${escapeXml(entry.kindLabel)}${numbered ? "" : ` — ${escapeXml(entry.title)}`}</h1>${markdown.processSync(entry.body).toString()}${entry.sourceUrl ? `<p class="source"><a href="${escapeXml(entry.sourceUrl)}">Japanese original</a></p>` : ""}`) }));
  const nav = wrap("Contents", `<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>${arc.entries.map((entry) => `<li><a href="${entry.slug}.xhtml">${escapeXml(entry.kindLabel)}${numbered ? "" : ` — ${escapeXml(entry.title)}`}</a></li>`).join("")}</ol></nav>`);
  const colophon = wrap(SITE_NAME, `<h1>${escapeXml(title)}</h1><p>Written by Tappei Nagatsuki.</p><p>An unofficial English fan translation by DrHeavenly.</p><p>${escapeXml(SITE_NAME)} · Version ${version}</p><p><a href="${absoluteUrl(`/arc/${arc.arcSlug}`)}">Website and updated editions</a></p>`);
  const opf = `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="edition"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="edition">${absoluteUrl(`/arc/${arc.arcSlug}`)}#${version}${numbered ? "-numbered" : ""}</dc:identifier><dc:title>${escapeXml(title)}</dc:title><dc:creator>Tappei Nagatsuki</dc:creator><dc:language>en</dc:language><dc:contributor>DrHeavenly</dc:contributor><meta property="dcterms:modified">${modified}</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="cover" href="edition.xhtml" media-type="application/xhtml+xml"/><item id="css" href="style.css" media-type="text/css"/>${arc.entries.map((entry) => `<item id="${entry.slug}" href="${entry.slug}.xhtml" media-type="application/xhtml+xml"/>`).join("")}</manifest><spine><itemref idref="cover"/>${arc.entries.map((entry) => `<itemref idref="${entry.slug}"/>`).join("")}</spine></package>`;
  return zipFiles([{ name: "mimetype", text: "application/epub+zip" }, { name: "META-INF/container.xml", text: '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>' }, { name: "OEBPS/content.opf", text: opf }, { name: "OEBPS/nav.xhtml", text: nav }, { name: "OEBPS/edition.xhtml", text: colophon }, { name: "OEBPS/style.css", text: "body{font-family:serif;line-height:1.65;margin:5%}p{margin:0 0 1em}h1{line-height:1.2}hr{margin:3em auto;width:25%}.source{margin-top:3em;font-size:.85em}blockquote{margin:1.5em 1em}" }, ...chapters.map((chapter) => ({ ...chapter, name: `OEBPS/${chapter.name}` }))]);
}
