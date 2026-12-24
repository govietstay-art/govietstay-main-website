import BWinkSpaTuyetMassageDaNang from "../../../components/b/pages/BWinkSpaTuyetMassageDaNang/BWinkSpaTuyetMassageDaNang";
import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './page.module.css';

const canonical = 'https://www.govietstay.com/partners/wink-spa-tuyet-massage-da-nang';
// Business-provided Maps URL only. Do not substitute a similar-looking spa listing.
const mapUrl = 'https://www.google.com/maps?q=16.0604247,108.2309542&entry=gps&shh=CAE&lucs=,94297699,100826479,94231188,94280568,47071704,100809209,94218641,94282134,100835694,94286869,100820247,100822504&g_ep=CAISEjI2LjM3LjIuOTc3MTgxMTk2MBgAIIgnKnEsOTQyOTc2OTksMTAwODI2NDc5LDk0MjMxMTg4LDk0MjgwNTY4LDQ3MDcxNzA0LDEwMDgwOTIwOSw5NDIxODY0MSw5NDI4MjEzNCwxMDA4MzU2OTQsOTQyODY4NjksMTAwODIwMjQ3LDEwMDgyMjUwNEICVk4%3D&skid=aaaab13f-c96e-4bf1-a309-44e6313f6651&g_st=ic';
const bookText = encodeURIComponent('Hello GoVietStay, I would like to book Wink Spa – Tuyết Massage near Son Tra Night Market with the 10% GoVietStay discount on all spa services. My preferred date, time, service and number of guests are: ');
const whatsapp = `https://wa.me/84937762607?text=${bookText}`;
// Wikimedia Commons: Dragon Bridge Da Nang 1.jpg by Christophe95, CC BY-SA 4.0.
const bridgePhoto = 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Dragon_Bridge_Da_Nang_1.jpg?width=960';

export const metadata: Metadata = {
  title: 'Wink Spa – Tuyết Massage | Near Son Tra Night Market & Dragon Bridge',
  description: 'Explore Son Tra Night Market and the Dragon Bridge weekend fire-and-water show, then unwind at Wink Spa – Tuyết Massage. Book spa services via GoVietStay for 10% off.',
  alternates: { canonical },
  openGraph: { title: 'Wink Spa – Tuyết Massage | Son Tra Night Market, Da Nang', description: 'A relaxing stop near the Dragon Bridge weekend show. Book spa services via GoVietStay and save 10%.', url: canonical, type: 'website', siteName: 'GoVietStay' },
};

const offerings = [
  ['Foot massage', 'Give your feet a rest after shopping and walking around the market.'],
  ['Body massage', 'Ask the spa about available treatments and session lengths.'],
  ['Foot scrub & care', 'Explore foot-care services shown on the business menu.'],
  ['Nail & other services', 'Contact the spa for the current complete service list.'],
];

export default function WinkSpaPage() {
  return (
    <>
      {/* Design B; metadata and structured data unchanged. */}
      <BWinkSpaTuyetMassageDaNang />
    </>
  );
}
