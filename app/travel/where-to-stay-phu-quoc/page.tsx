import BWhereToStayPhuQuoc from "../../../components/b/pages/BWhereToStayPhuQuoc/BWhereToStayPhuQuoc";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import { buildPhuQuocMetadata, phuQuocSchemas } from "../../../components/phu-quoc-seo/PhuQuocSeoPage";
import { phuQuocSeoPages } from "../../../lib/phu-quoc-seo-pages";

const data = phuQuocSeoPages["where-to-stay-phu-quoc"];

const canonical = "https://www.govietstay.com/travel/where-to-stay-phu-quoc";
export const metadata = { ...buildPhuQuocMetadata(data), alternates: { canonical, languages: hreflangFor(canonical, { en: canonical, "de-DE": "https://www.govietstay.com/de/phu-quoc/wo-uebernachten" }) } };

export default function Page() {
  return <>{phuQuocSchemas(data)}<BWhereToStayPhuQuoc slots={{ book: <PublicInquiryForm productCode={data.slug} productName={data.title} sourcePage={"/travel/"+data.slug} locale="en" /> }} /></>; // design B, same metadata and structured data
}
