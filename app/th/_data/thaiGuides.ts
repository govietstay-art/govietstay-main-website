import type { ThaiGuideData } from "../_components/ThaiGuidePage";
import { THAI_GUIDES_PHASE1 } from "./thaiGuidesPhase1";
import { THAI_GUIDES_PHASE2 } from "./thaiGuidesPhase2";

export const ALL_THAI_GUIDES: ThaiGuideData[] = [
  ...THAI_GUIDES_PHASE1,
  ...THAI_GUIDES_PHASE2,
];

export const THAI_GUIDE_BY_SLUG: Record<string, ThaiGuideData> = Object.fromEntries(
  ALL_THAI_GUIDES.map((g) => [g.slug, g]),
);

export function getThaiGuideWithRelated(slug: string) {
  const guide = THAI_GUIDE_BY_SLUG[slug];
  if (!guide) throw new Error(`Unknown Thai guide slug: ${slug}`);
  const related = guide.relatedSlugs
    .map((rs) => THAI_GUIDE_BY_SLUG[rs])
    .filter((x): x is ThaiGuideData => Boolean(x))
    .map((x) => ({ slug: x.slug, shortTitle: x.shortTitle, lead: x.lead }));
  return { guide, related };
}

export const THAI_DIRECTORY_GROUPS: {
  title: string;
  items: { slug: string; label: string; desc: string }[];
}[] = [
  {
    title: "ภาคกลางและฟูก๊วก (ทัวร์และจุดหมายหลัก)",
    items: [
      { slug: "phu-quoc", label: "ทัวร์ฟูก๊วกและกระเช้า Hon Thom", desc: "ครบ 13 โปรแกรม 3–4 เกาะ เรือเร็ว ดำน้ำตื้น ตกหมึก และทัวร์บนเกาะ" },
      { slug: "hue-private-tour", label: "ทัวร์เว้และรถไฟชมวิวชายฝั่ง", desc: "พระราชวังเว้ สุสานจักรพรรดิ รถไฟ Heritage Train และรถส่วนตัวผ่านไฮวันพาส" },
      { slug: "hoi-an-memories", label: "โชว์ Hoi An Memories", desc: "ตารางราคาตั๋ว ECO / HIGH / VIP และคอมโบเดินเมืองเก่าฮอยอันยามค่ำ" },
      { slug: "cham-island", label: "ทัวร์เกาะจาม (Cham Island)", desc: "เรือเร็วจากดานัง/ฮอยอัน ดำน้ำตื้นชมปะการังและพักผ่อนริมหาด" },
      { slug: "private-family-tour", label: "ทัวร์ครอบครัวและกลุ่มเล็กส่วนตัว", desc: "จัดเวลาเที่ยวไม่เร่งรีบสำหรับเด็กและผู้ใหญ่ ครอบคลุมดานัง ฮอยอัน เว้ ฟูก๊วก" },
    ],
  },
  {
    title: "ตั๋วเข้าชม รถส่วนตัว วีซ่า และ eSIM",
    items: [
      { slug: "attraction-tickets", label: "ตั๋วเข้าชมสถานที่ท่องเที่ยว", desc: "ราคาหน้าเคาน์เตอร์บานาฮิลล์ Hoi An Memories VinWonders และนุยถันตาย" },
      { slug: "da-nang-airport-transfer", label: "รถรับส่งสนามบินดานัง (DAD)", desc: "รถส่วนตัว 4 / 7 / 16 ที่นั่ง ราคาต่อคันชัดเจน ติดตามไฟลต์ให้ล่วงหน้า" },
      { slug: "da-nang-private-car", label: "รถส่วนตัวพร้อมคนขับ ดานัง-ฮอยอัน-เว้", desc: "เช่ารถพร้อมคนขับไปบานาฮิลล์ ฮอยอัน เว้ หรือเหมาวันปรับจุดแวะได้" },
      { slug: "phu-quoc-airport-transfer", label: "รถรับส่งสนามบินฟูก๊วก (PQC)", desc: "รับส่งส่วนตัวทุกโซนบนเกาะฟูก๊วก (กลาง ใต้ เหนือ) และรถเที่ยวรอบเกาะ" },
      { slug: "vietnam-visa-for-thai", label: "วีซ่าเวียดนามสำหรับคนไทย", desc: "สิทธิ์ฟรีวีซ่า 30 วัน เช็กลิสต์เอกสารเข้าประเทศ และข้อมูล e-Visa" },
      { slug: "vietnam-esim", label: "eSIM เวียดนาม", desc: "วิธีเตรียมเน็ตก่อนบิน ลิงก์หน้าแพ็กเกจ eSIM และสิทธิ์ eSIM ฟรี" },
    ],
  },
  {
    title: "ภาคใต้ของเวียดนาม (ไซ่ง่อน โฮจอม มุยเน่)",
    items: [
      { slug: "ho-chi-minh", label: "โฮจิมินห์ (ไซ่ง่อน)", desc: "ซิตี้ทัวร์ อุโมงค์กู๋จี แม่น้ำโขง และจุดเชื่อมต่อรถส่วนตัวไปทะเล" },
      { slug: "ho-tram", label: "โฮจอม (Ho Tram)", desc: "ทะเลสงบ รีสอร์ตพักผ่อน และบริการรถส่วนตัวรับส่งจากโฮจิมินห์" },
      { slug: "mui-ne", label: "มุยเน่ (Mui Ne)", desc: "เนินทรายขาว เนินทรายแดง แฟรี่สตรีม และรถส่วนตัวจากโฮจิมินห์/โฮจอม" },
    ],
  },
];
