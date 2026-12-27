import { arcBlurb } from "@/lib/arcs";
import type { ArcSummary } from "@/lib/chapters";
import type { IfRoute } from "@/lib/ifStories";
import type { Volume } from "@/lib/palette";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import { zip } from "@/lib/zip";

export const COVER_SIZE = { width: 1200, height: 1800 };

export function epubFile(arc: ArcSummary): string {
  return `rezero-arc-${arc.arcSlug}.epub`;
}

export function ifEpubFile(route: string): string {
  return `rezero-${route}-if.epub`;
}

interface Book {
  /** Its title in a reader's library */
  title: string;
  /** On the title page: the name, and the line set small above it */
  name: string;
  over?: string;
  /** Its page on the site, which also identifies it */
  url: string;
  /** For the reader's library. IF routes have none: theirs spoil the main story, and nothing can fold them away there */
  blurb?: string;
  /** Its place in the main story */
  position?: number;
  volume: Volume;
  nameJa: string;
  chapters: { slug: string; heading: string; label: string; title: string; body: string }[];
}

export function arcBook(arc: ArcSummary): Book {
  const title = `Re:Zero ${arc.title}`;
  return {
    title,
    name: arc.name ?? title,
    over: arc.name && `Re:Zero Arc ${arc.arc}`,
    url: `${SITE_ORIGIN}/arc/${arc.arcSlug}`,
    blurb: arcBlurb(arc.arc),
    position: arc.arc,
    volume: arc.arc,
    nameJa: arc.nameJa ?? "",
    chapters: arc.entries.map((e) => ({ slug: e.slug, heading: e.heading, label: e.kindLabel, title: e.title, body: e.body })),
  };
}

export function ifBook(route: IfRoute): Book {
  return {
    title: `Re:Zero ${route.name} IF: ${route.title}`,
    name: route.title,
    over: `Re:Zero ${route.name} IF`,
    url: `${SITE_ORIGIN}/if/${route.route}`,
    volume: route.route,
    nameJa: route.nameJa,
    chapters: route.parts.map((p) => ({ slug: p.story, heading: `${p.label}: ${p.title}`, label: p.label, title: p.title, body: p.body })),
  };
}

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The finals use only paragraphs, `*italics*` and `***` scene breaks. */
function prose(markdown: string): string {
  let opening = true;
  return markdown.trim().split(/\n\s*\n/).map((block) => {
    if (/^(\*\s*){3,}$|^-{3,}$/.test(block.trim())) {
      opening = true;
      return `<hr/>`;
    }
    const text = escape(block.trim()).replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/\n/g, " ");
    const html = opening ? `<p class="first">${text}</p>` : `<p>${text}</p>`;
    opening = false;
    return html;
  }).join("\n");
}

function page(title: string, body: string, attributes = ""): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en" xml:lang="en">
<head><title>${escape(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body${attributes}>
${body}
</body>
</html>
`;
}

const STYLE = `body { margin: 0 5%; line-height: 1.5; }
h1 { margin: 3em 0 2em; font-size: 1.5em; font-weight: normal; line-height: 1.25; text-align: center; }
h1 small { display: block; margin-bottom: .5em; font-size: .6em; }
p { margin: 0; text-indent: 1.4em; }
p.first { text-indent: 0; }
hr { width: 20%; margin: 1.6em auto; border: 0; border-top: 1px solid; }
nav ol { padding: 0; list-style: none; }
nav li { margin: .5em 0; }
.cover { margin: 0; text-align: center; }
.cover img { max-width: 100%; max-height: 100vh; }
.title { margin-top: 25%; text-align: center; }
.title h1 { margin: 0 0 1em; font-size: 2em; }
.title p { margin: .5em 0; text-indent: 0; }
`;

const chapterFile = (entry: { slug: string }) => `${entry.slug}.xhtml`;

/** A volume's published chapters as one EPUB 3 book, with the older contents list some e-readers still need. */
export function buildEpub({ title, name, over, url: id, blurb, position, chapters }: Book, cover: Buffer): Buffer {
  const pages = ["cover.xhtml", "title.xhtml", "nav.xhtml", ...chapters.map(chapterFile)];
  const itemId = (file: string) => `x-${file.replace(/\W/g, "-")}`;

  const opf = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="en">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="id">${id}</dc:identifier>
<dc:title>${escape(title)}</dc:title>
<dc:language>en</dc:language>
<dc:creator>Tappei Nagatsuki</dc:creator>
<dc:contributor>${SITE_NAME}</dc:contributor>
${blurb ? `<dc:description>${escape(blurb)}</dc:description>\n` : ""}<meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta>
<meta property="belongs-to-collection" id="series">Re:Zero</meta>
<meta refines="#series" property="collection-type">series</meta>
${position ? `<meta refines="#series" property="group-position">${position}</meta>\n` : ""}<meta name="cover" content="cover-image"/>
</metadata>
<manifest>
<item id="cover-image" href="cover.png" media-type="image/png" properties="cover-image"/>
<item id="style" href="style.css" media-type="text/css"/>
<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
${pages.map((file) => `<item id="${itemId(file)}" href="${file}" media-type="application/xhtml+xml"${file === "nav.xhtml" ? ' properties="nav"' : ""}/>`).join("\n")}
</manifest>
<spine toc="ncx">
${pages.map((file) => `<itemref idref="${itemId(file)}"/>`).join("\n")}
</spine>
</package>
`;

  const ncx = `<?xml version="1.0" encoding="utf-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
<head><meta name="dtb:uid" content="${id}"/></head>
<docTitle><text>${escape(title)}</text></docTitle>
<navMap>
${chapters.map((entry, i) => `<navPoint id="n${i + 1}" playOrder="${i + 1}"><navLabel><text>${escape(entry.heading)}</text></navLabel><content src="${chapterFile(entry)}"/></navPoint>`).join("\n")}
</navMap>
</ncx>
`;

  const contents = `<nav epub:type="toc" role="doc-toc">
<h1>Contents</h1>
<ol>
${chapters.map((entry) => `<li><a href="${chapterFile(entry)}">${escape(entry.heading)}</a></li>`).join("\n")}
</ol>
</nav>`;

  const titlePage = `<div class="title">
<h1>${over ? `<small>${escape(over)}</small>` : ""}${escape(name)}</h1>
<p>Tappei Nagatsuki</p>
<p>An unofficial English translation</p>
<p><a href="${id}">${SITE_NAME}</a></p>
</div>`;

  return zip([
    // Readers identify the format by this file, so it comes first and uncompressed.
    { path: "mimetype", data: "application/epub+zip", store: true },
    { path: "META-INF/container.xml", data: `<?xml version="1.0" encoding="utf-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
<rootfiles><rootfile full-path="book/book.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>
` },
    { path: "book/book.opf", data: opf },
    { path: "book/toc.ncx", data: ncx },
    { path: "book/style.css", data: STYLE },
    { path: "book/cover.png", data: cover, store: true },
    { path: "book/cover.xhtml", data: page("Cover", `<div class="cover"><img src="cover.png" alt="${escape(title)}"/></div>`, ' epub:type="cover"') },
    { path: "book/title.xhtml", data: page(title, titlePage, ' epub:type="titlepage"') },
    { path: "book/nav.xhtml", data: page("Contents", contents) },
    ...chapters.map((entry) => ({
      path: `book/${chapterFile(entry)}`,
      data: page(entry.heading, `<h1>${entry.title && entry.title !== entry.label ? `<small>${escape(entry.label)}</small>${escape(entry.title)}` : escape(entry.heading)}</h1>\n${prose(entry.body)}`, ' epub:type="bodymatter"'),
    })),
  ]);
}
