import { hreflangFor } from "../../../../lib/seo/hreflangClusters";
import { russianPhuQuocPages } from "../../../../lib/russian-phu-quoc-cluster";

const BASE_URL = "https://www.govietstay.com";

export async function GET() {
  const urls = [
    ...russianPhuQuocPages.map((page) => ({ url: `${BASE_URL}${page.path}`, lastModified: page.updated ?? (page.slug === "index" || page.slug === "sunset-town" || page.slug === "chto-posmotret" || page.slug === "from-moscow" ? "2026-09-28" : "2026-09-10") })),
    { url: `${BASE_URL}/ru/phu-quoc-help`, lastModified: "2026-09-10" },
    { url: `${BASE_URL}/ru/phu-quoc/hon-thom`, lastModified: "2026-09-28" },
    // Static Russian buyer guides belong in the cluster sitemap alongside dynamic guides.
    ...[
      "/ru/phu-quoc/transport",
      "/ru/phu-quoc/snorkling",
      "/ru/phu-quoc/gde-ostanovitsya",
      "/ru/phu-quoc/pervyy-raz",
    ].map((path) => ({ url: `${BASE_URL}${path}`, lastModified: null })),
    { url: `${BASE_URL}/ru/phu-quoc/individualnye-ekskursii`, lastModified: "2026-10-12" },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    ({url,lastModified}) => `  <url>
    <loc>${url}</loc>
    ${lastModified ? `<lastmod>${lastModified}</lastmod>` : ""}
    <changefreq>weekly</changefreq>${Object.entries(hreflangFor(url) ?? {})
      .map(([code, href]) => `\n    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`)
      .join("")}
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
