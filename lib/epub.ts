import { arcBlurb } from "@/lib/arcs";
import type { ArcSummary, ChapterEntry } from "@/lib/chapters";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import { zip } from "@/lib/zip";

export const COVER_SIZE = { width: 1200, height: 1800 };

export function epubFile(arc: ArcSummary): string {
  return `rezero-arc-${arc.arcSlug}.epub`;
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

const chapterFile = (entry: ChapterEntry) => `${entry.slug}.xhtml`;

/** An arc's published chapters as one EPUB 3 book, with the older contents list some e-readers still need. */
export function buildEpub(arc: ArcSummary, cover: Buffer): Buffer {
  const title = `Re:Zero ${arc.title}`;
  const id = `${SITE_ORIGIN}/arc/${arc.arcSlug}`;
  const blurb = arcBlurb(arc.arc);
  const chapters = arc.entries;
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
<meta refines="#series" property="group-position">${arc.arc}</meta>
<meta name="cover" content="cover-image"/>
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
<h1>${arc.name ? `<small>Re:Zero Arc ${arc.arc}</small>${escape(arc.name)}` : escape(title)}</h1>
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
      data: page(entry.heading, `<h1>${entry.title && entry.title !== entry.kindLabel ? `<small>${escape(entry.kindLabel)}</small>${escape(entry.title)}` : escape(entry.heading)}</h1>\n${prose(entry.body)}`, ' epub:type="bodymatter"'),
    })),
  ]);
}
