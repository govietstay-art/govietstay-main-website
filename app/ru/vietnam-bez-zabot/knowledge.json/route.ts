import { CATEGORIES, ENTRIES, FACTS, factDueDate } from "../../../../lib/russia/knowledge";

// Read-only export of the Knowledge Center index for the existing Learning Engine / Central
// Intelligence flow and the Telegram bot. It is generated from lib/russia/knowledge.ts (one source
// of truth); it holds no content of its own and nothing is written anywhere. Not for search engines.
export const dynamic = "force-static";

export function GET() {
  const body = {
    schema: "govietstay.ru-knowledge-export/2",
    // Shaped like gvs_knowledge_private.research_records (ops-hub Learning Engine design, decision 0003)
    // so it can go through the sanitized review queue. It is a CANDIDATE export: nothing here is
    // ingested automatically, and review_status stays "pending" until ChatGPT/owner approve it.
    target: "gvs_knowledge_private.research_records",
    site: "https://www.govietstay.com",
    language: "ru",
    categories: CATEGORIES,
    facts: FACTS.map((f) => ({
      record_type: "fact",
      source_set: "ru-knowledge-center",
      category: f.cat,
      location: null,
      audience: "public",
      contains_pii: false,
      source_confidence: f.source.url.startsWith("/") ? "own_policy_owner_confirmed" : "public_source",
      source_verified: true,
      verified_at: f.verifiedAt,
      recheck_by: factDueDate(f),
      review_status: "pending",
      record: { id: f.id, text: f.text, source: f.source, used_on: f.usedOn },
    })),
    // Pointers to pages, not knowledge records: lets a bot link to the right page.
    page_pointers: ENTRIES.map((e) => ({ id: e.id, title: e.title, summary: e.summary, categories: e.cats, kind: e.kind, verified_at: e.verifiedAt ?? null, url: e.href.startsWith("http") ? e.href : `https://www.govietstay.com${e.href}` })),
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "content-type": "application/json; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=0, s-maxage=3600" },
  });
}
