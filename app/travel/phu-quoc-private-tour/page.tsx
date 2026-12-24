import { buildPhuQuocMetadata, phuQuocSchemas } from "../../../components/phu-quoc-seo/PhuQuocSeoPage";
import BPhuQuocPrivateTour from "../../../components/b/pages/BPhuQuocPrivateTour/BPhuQuocPrivateTour";
import PublicInquiryForm from "../../../components/PublicInquiryForm";
import { phuQuocSeoPages } from "../../../lib/phu-quoc-seo-pages";

const data = phuQuocSeoPages["phu-quoc-private-tour"];

export const metadata = buildPhuQuocMetadata(data);

export default function Page() {
  // Design B, with the same structured data and inquiry form as PhuQuocSeoPage.
  return <>
    {phuQuocSchemas(data)}
    <BPhuQuocPrivateTour slots={{ book: <PublicInquiryForm productCode={data.slug} productName={data.title} sourcePage={"/travel/"+data.slug} locale="en" /> }} />
  </>;
}
