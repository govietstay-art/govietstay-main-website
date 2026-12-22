// A route handler instead of app/robots.ts, because Next.js cannot emit Yandex's Clean-param.
export const dynamic = "force-static";

const BASE = "https://www.govietstay.com";
const SITEMAPS = [
  "/sitemap.xml",
  "/visa-sitemap.xml",
  "/local-experiences/sitemap.xml",
  "/ru/phu-quoc/sitemap.xml",
  "/ru/aktualno/sitemap.xml",
  "/ko/phu-quoc/sitemap.xml",
  "/fr/sitemap.xml",
  "/mn/sitemap.xml",
  "/stays-sitemap.xml",
  "/free-esim-sitemap.xml",
  "/travel-kit-sitemap.xml",
];

// Tracking parameters that never change what a page shows. Yandex reported pages with
// different GET parameters as duplicates; with Clean-param it merges them into one URL.
// Never list a parameter that changes content (city, region, tours, part, hours, status).
const TRACKING = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "yclid", "ysclid", "gclid", "gbraid", "wbraid", "fbclid", "mibextid", "ref", "_openstat", "etext"];

const RULES = ["Allow: /", "Disallow: /api/"];

export function GET() {
  const body = [
    "User-Agent: *",
    ...RULES,
    "",
    // Yandex ignores the * section once it has its own, so the shared rules are repeated.
    "User-agent: Yandex",
    ...RULES,
    `Clean-param: ${TRACKING.join("&")}`,
    "",
    `Host: ${BASE}`,
    ...SITEMAPS.map((path) => `Sitemap: ${BASE}${path}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
