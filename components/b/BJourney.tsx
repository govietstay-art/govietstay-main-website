"use client";
/** Design B homepage: "Start my journey" (#my-journey) opens the existing My Vietnam Journey modal, as on the live homepage. */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
const JourneyModal = dynamic(() => import("../JourneyModal"), { ssr: false });
export default function BJourney() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => { if (location.hash === "#my-journey") setOpen(true); };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  const close = () => {
    setOpen(false);
    if (location.hash === "#my-journey") history.replaceState(null, "", location.pathname + location.search + "#journey-gift");
  };
  return open ? <JourneyModal onClose={close} /> : null;
}
