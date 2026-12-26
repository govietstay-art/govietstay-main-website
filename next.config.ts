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
  // Serve the independent tropical-brand microsite on GoVietStay's own domain.
  // Existing GoVietStay pages and their Next.js layouts are unchanged.
  async rewrites() {
    return [
      { source: "/the-coolest-beer-station", destination: "/beer-station/index.html" },
    ];
  },
};

export default nextConfig;
