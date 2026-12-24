import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type {Metadata} from "next";
import BHome from "../../components/b/home/BHome";
import BTourDialog from "../../components/b/BTourDialog";
import BJourney from "../../components/b/BJourney";
import BTickets from "../../components/b/BTickets";
import BGuestGallery from "../../components/b/BGuestGallery";
import BServices from "../../components/b/BServices";
import { ReviewCarousel } from "../../components/social/ReviewWidgets";
import "../../components/b/BExtras.css";
export const metadata:Metadata={
 title:{absolute:"Private Tours in Da Nang, Hoi An, Hue & Phu Quoc | GoVietStay"},
 description:"GoVietStay provides private tours, airport transfers, attraction tickets and trusted local travel support in Da Nang, Hoi An, Hue & Phu Quoc. WhatsApp 24/7.",
 alternates:{canonical:"https://www.govietstay.com",languages:hreflangFor("https://www.govietstay.com", {en:"https://www.govietstay.com",ru:"https://www.govietstay.com/ru","it-IT":"https://www.govietstay.com/it","x-default":"https://www.govietstay.com"})},
 openGraph:{type:"website",locale:"en_US",url:"https://www.govietstay.com",siteName:"GoVietStay",
  title:"Private Tours in Da Nang, Hoi An, Hue & Phu Quoc | GoVietStay",
  description:"GoVietStay provides private tours, airport transfers, attraction tickets and trusted local travel support in Da Nang, Hoi An, Hue & Phu Quoc. WhatsApp 24/7.",
  images:[{url:"https://www.govietstay.com/og/hoi-an.jpg",alt:"GoVietStay Vietnam tours"}]},
 twitter:{card:"summary_large_image",title:"Private Tours in Da Nang, Hoi An, Hue & Phu Quoc | GoVietStay",description:"Private tours, airport transfers, attraction tickets and trusted local travel support in Da Nang, Hoi An, Hue & Phu Quoc.",images:["https://www.govietstay.com/og/hoi-an.jpg"]},
};
export default function Page(){return <>
  <BHome slots={{
    tickets:<BTickets/>,
    services:<BServices/>,
    gallery:<BGuestGallery/>,
    reviews:<div className="brev"><ReviewCarousel/></div>,
  }}/>
  <BTourDialog/>
  <BJourney/>
  {/* Polish and Belarusian guide links are inside BHome (section "Guides in other languages"). */}
</>;}
