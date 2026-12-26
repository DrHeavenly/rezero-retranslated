import { randomBytes } from "node:crypto";
import { put } from "@vercel/blob";
import { REPORT_FIELD_MAX, type PassageReportData } from "@/lib/report";

/**
 * Saves a passage report as one JSON file in the private Blob store, read with
 * `tools/reports.mjs`. A Vercel firewall rule limits how often one address can call this.
 */

const BODY_MAX = 40_000;

const text = (value: unknown, max: number) => (typeof value === "string" && value.length <= max ? value.trim() : undefined);

function parse(body: string): PassageReportData | "spam" | undefined {
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(body);
  } catch {
    return;
  }
  if (!data || typeof data !== "object") return;
  // A field people can't see; only a form-filling bot puts anything in it.
  if (data.website) return "spam";
  const page = text(data.page, 60);
  const title = text(data.title, 200);
  const version = text(data.version, 64);
  const passage = text(data.passage, REPORT_FIELD_MAX);
  const note = text(data.note, REPORT_FIELD_MAX);
  const paragraph = text(data.paragraph, 20);
  if (!page || !/^\/(arc\/\d\d\/[a-z]+\d+[a-z]?|if\/[a-z0-9_]+)$/.test(page)) return;
  if (!version || !/^[0-9a-f]{64}$/.test(version)) return;
  if (title === undefined || note === undefined || !passage) return;
  return { page, title, version, paragraph: paragraph && /^p-\d+$/.test(paragraph) ? paragraph : undefined, passage, note };
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return new Response(null, { status: 403 });

  if (Number(request.headers.get("content-length")) > BODY_MAX) return new Response(null, { status: 413 });
  const body = await request.text();
  if (body.length > BODY_MAX) return new Response(null, { status: 413 });

  const report = parse(body);
  if (!report) return new Response(null, { status: 400 });
  if (report === "spam") return new Response(null, { status: 204 });

  const time = new Date().toISOString();
  const name = `reports/${time.slice(0, 19).replace(/:/g, "-")}-${randomBytes(4).toString("hex")}.json`;
  try {
    await put(name, JSON.stringify({ time, ...report }, null, 2), { access: "private", contentType: "application/json" });
  } catch (error) {
    console.error("Passage report not saved:", error);
    return new Response(null, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
