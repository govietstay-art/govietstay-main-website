import BPhuQuocSnorkeling from "../../../components/b/pages/BPhuQuocSnorkeling/BPhuQuocSnorkeling";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { buildPhuQuocMetadata, phuQuocSchemas } from "../../../components/phu-quoc-seo/PhuQuocSeoPage";
import { phuQuocSeoPages } from "../../../lib/phu-quoc-seo-pages";

const data = phuQuocSeoPages["phu-quoc-snorkeling"];

export const metadata = buildPhuQuocMetadata(data);

export default function Page() {
  return <>{phuQuocSchemas(data)}<BPhuQuocSnorkeling slots={{ book: <PublicInquiryForm productCode={data.slug} productName={data.title} sourcePage={"/travel/"+data.slug} locale="en" /> }} /></>; // design B, same metadata and structured data
}
