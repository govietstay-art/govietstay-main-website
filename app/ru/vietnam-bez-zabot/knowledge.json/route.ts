import { CATEGORIES, ENTRIES, FACTS, factDueDate } from "../../../../lib/russia/knowledge";

// Read-only export of the Knowledge Center index for the existing Learning Engine / Central
// Intelligence flow and the Telegram bot. It is generated from lib/russia/knowledge.ts (one source
// of truth); it holds no content of its own and nothing is written anywhere. Not for search engines.
export const dynamic = "force-static";

export function GET() {
  const body = {
    schema: "govietstay.ru-knowledge-index/1",
    site: "https://www.govietstay.com",
    language: "ru",
    categories: CATEGORIES,
    entries: ENTRIES.map((e) => ({ ...e, url: e.href.startsWith("http") ? e.href : `https://www.govietstay.com${e.href}` })),
    facts: FACTS.map((f) => ({ ...f, reviewDueBy: factDueDate(f) })),
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "content-type": "application/json; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=0, s-maxage=3600" },
  });
}
