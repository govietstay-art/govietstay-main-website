type Tracker = { event: (name: string, extra: { metadata: Record<string, string> }) => void };

/** Sends one anonymous Local Food event. Respects Do Not Track, GPC and the site opt-out. */
export function track(event: string, md: Record<string, string>) {
  try {
    if (navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return;
    if (localStorage.getItem("gvs_analytics_optout") === "1") return;
    (window as unknown as { GoVietStayTracking?: Tracker }).GoVietStayTracking?.event("other", { metadata: { event, event_version: "b1", ...md } });
  } catch {
    /* tracking never breaks the page */
  }
}
