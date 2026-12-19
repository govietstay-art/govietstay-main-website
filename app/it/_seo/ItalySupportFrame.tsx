import type {ReactNode} from "react";
import ItalySupport from "./ItalySupport";
import {buildWhatsappInquiryUrl} from "../../../lib/seo/whatsappInquiry";

/** Adds the Italian WhatsApp + Telegram bar to Italian routes rendered by
 *  shared multi-locale components, without touching those components. */
export default function ItalySupportFrame({topic,children}:{topic:string;children:ReactNode}){
  const wa=buildWhatsappInquiryUrl(`Ciao GoVietStay! Ho una domanda su: ${topic}. Date: ... Persone: ...`);
  return <>{children}<div aria-hidden="true" style={{height:"calc(84px + env(safe-area-inset-bottom, 0px))"}}/><ItalySupport whatsappUrl={wa}/></>;
}
