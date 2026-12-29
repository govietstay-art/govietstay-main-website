import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Which build this is, for the booking forms in the browser (lib/liveHosts.ts). Both are set by Vercel.
  env: {
    NEXT_PUBLIC_GVS_BUILD_ENV: process.env.VERCEL_ENV || "",
    NEXT_PUBLIC_GVS_BUILD_BRANCH: process.env.VERCEL_GIT_COMMIT_REF || "",
  },
  // app/ has one root layout per language, so unmatched URLs need their own 404 page.
  experimental: { globalNotFound: true },
  // Third-party photos used on /ru pages are fetched once by GoVietStay's own
  // image optimizer and served from govietstay.com (guests' browsers never call
  // Wikimedia or Unsplash directly). Exact paths only.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/thumb/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" },
    ],
  },
  async headers() {
    return [
      { source: "/data/discovery/v1/:file", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }, {key:"X-Robots-Tag",value:"noindex"}] },
      { source: "/logo.png", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/ar-assets/logo.webp", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
      { source: "/ar-assets/hero-hoian.webp", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
    ];
  },
  // Long Thanh guides live on longthanh.govietstay.com (south repo, text from PR #55: domestic flights proposed from October 2027).
  // David chose on 23/12/2026 22:55 VN to send the old main-site copies there instead of keeping two versions.
  async redirects() {
    return [
      // /travel-kit has no language in the address and returned 404. Send it to the English kit.
      { source: "/travel-kit", destination: "/en/travel-kit", permanent: false },
      { source: "/travel-kit/:page(family-planner|food|packing)", destination: "/en/travel-kit/:page", permanent: false },
      { source: "/long-thanh-guides", destination: "https://longthanh.govietstay.com/en", permanent: true },
      { source: "/long-thanh-guides/:lang(en|ru|it)", destination: "https://longthanh.govietstay.com/:lang", permanent: true },
      {
        source: "/long-thanh-guides/:lang(en|ru|it)/:slug(airport-opening|airport-guide|long-thanh-vs-tan-son-nhat|to-ho-chi-minh-city|to-tan-son-nhat|arrival-guide)",
        destination: "https://longthanh.govietstay.com/:lang/:slug",
        permanent: true,
      },
    ];
  },
  // Serve the independent tropical-brand microsite on GoVietStay's own domain.
  // Existing GoVietStay pages and their Next.js layouts are unchanged.
  async rewrites() {
    return [
      { source: "/the-coolest-beer-station", destination: "/beer-station/index.html" },
    ];
  },
};

export default nextConfig;
