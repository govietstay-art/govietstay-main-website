"use client";
import { useEffect } from "react";
import { sendPublicInquiry } from "../../lib/publicInquiryClient";

declare global { interface Window { gvsSendPublicInquiry?: typeof sendPublicInquiry } }

// Lets a design B page's inline script save an inquiry through the same client the live page uses
// (lib/publicInquiryClient → gvs-public-inquiry). Previews and local runs save nothing, as in that client.
export default function BInquiryBridge() {
  useEffect(() => {
    window.gvsSendPublicInquiry = sendPublicInquiry;
    return () => { delete window.gvsSendPublicInquiry; };
  }, []);
  return null;
}
