export const SITE_NAME = "Re:Zero Re:Translated";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://rezero-retranslated.vercel.app").replace(/\/$/, "");
export const COMMUNITY_URL = "https://www.reddit.com/r/Re_Zero/";
export const absoluteUrl = (pathname: string) => new URL(pathname, SITE_URL).toString();

export function escapeXml(value: string): string {
  return value.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char]!);
}
