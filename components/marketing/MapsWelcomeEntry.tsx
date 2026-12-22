"use client";

// Pages are served from the CDN cache, so the Google Maps strip is decided in the browser:
// only on /, /ru and /tw, and only when /go/maps added utm_source=google_maps to the URL.
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const MapsWelcome = dynamic(() => import("./MapsWelcome"), { ssr: false });
const ENTRY_PATHS = new Set(["/", "/ru", "/tw"]);
const subscribe = () => () => {};
const isMapsEntry = () =>
  ENTRY_PATHS.has(location.pathname.replace(/\/+$/, "") || "/") &&
  new URLSearchParams(location.search).get("utm_source") === "google_maps";

export default function MapsWelcomeEntry({ locale }: { locale: string }) {
  const show = useSyncExternalStore(subscribe, isMapsEntry, () => false);
  return show ? <MapsWelcome locale={locale} /> : null;
}
