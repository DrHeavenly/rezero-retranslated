import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex } from "@/lib/ifStories";

// Built once as a static file; the search palette fetches it the first time it opens.
export const dynamic = "force-static";

export function GET() {
  return Response.json([...getSearchIndex(), ...getIfSearchIndex()]);
}
