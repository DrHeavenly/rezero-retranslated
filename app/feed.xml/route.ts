import { getUpdates, updateTitle } from "@/lib/updates";
import { absoluteUrl, escapeXml, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";
export function GET() {
  const events = getUpdates();
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(SITE_NAME)}</title><link>${absoluteUrl("/")}</link><description>New chapters and revisions.</description><language>en</language><atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>${events.map((event) => `<item><title>${escapeXml(updateTitle(event))}</title><link>${absoluteUrl(`/updates#${event.id}`)}</link><guid>${absoluteUrl(`/updates#${event.id}`)}</guid><pubDate>${new Date(`${event.date}T00:00:00Z`).toUTCString()}</pubDate><description>${escapeXml(event.chapters.map((chapter) => chapter.label).join(", "))}</description></item>`).join("")}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
