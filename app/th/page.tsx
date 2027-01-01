import { hreflangFor } from "../../lib/seo/hreflangClusters";
import Link from "next/link";
import type { Metadata } from "next";
import PublicInquiryForm from "../../components/PublicInquiryForm";
import "../../components/b/home/BHome.css";
import RequestDialog from "./RequestDialog";
import HeroPostcard from "./HeroPostcard";
import PracticalServices from "./PracticalServices";
import { catalogue, Excursion } from "./Excursion";
import { THAI_DIRECTORY_GROUPS } from "./_data/thaiGuides";
import s from "./Hub.module.css";

export const metadata: Metadata = {
  title: "ทัวร์ส่วนตัวดานัง ฮอยอัน เว้ และฟูก๊วก | GoVietStay",
  description: "เที่ยวเวียดนามกับคนที่คุณเลือก ทัวร์ส่วนตัวดานัง บานาฮิลล์ ฮอยอัน เว้ และฟูก๊วก มีรถรับส่งและทีมท้องถิ่นช่วยดูแล ขอราคาได้ก่อนจอง",
  alternates: { canonical: "https://www.govietstay.com/th", languages: hreflangFor("https://www.govietstay.com/th", { "th-TH": "https://www.govietstay.com/th" }) },
  openGraph: { title: "เที่ยวดานัง ฮอยอัน และฟูก๊วกกับ GoVietStay", description: "เลือกทัวร์วันเดียว หรือจัดทริปส่วนตัวตามวันเดินทางของคุณ", images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"] },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
};

const whatsapp =
  "https://wa.me/84937762607?text=" +
  encodeURIComponent("สวัสดีครับ/ค่ะ กำลังวางแผนเที่ยวเวียดนาม วันที่เดินทาง จำนวนคน และเมืองที่อยากไปคือ ");

const regions: [string, string, string, [string, string][]][] = [
  [
    "central",
    "ดานัง ฮอยอัน และเว้",
    "พักที่ดานังแล้วไปฮอยอันช่วงเย็นได้ ส่วนเว้ควรเผื่อทั้งวัน ถ้าเดินทางระหว่างเมือง ลองเทียบรถไฟเลียบชายฝั่งกับเส้นทางผ่านไฮวันพาส",
    [
      ["บานาฮิลล์", "/th/ba-na-hills-private-tour"],
      ["ฮอยอันและเรือกระด้ง", "/th/hoi-an-private-tour"],
      ["ดานัง 4 วัน 3 คืน", "/th/da-nang-private-package-4d3n"],
      ["ทัวร์เว้และรถไฟ", "/th/hue-private-tour"],
      ["เกาะจาม", "/th/cham-island"],
    ],
  ],
  [
    "pq",
    "ฟูก๊วก",
    "ถ้าอยากออกทะเล ทางใต้ของเกาะสะดวกกว่า เผื่อวันว่างไว้หนึ่งวัน เผื่อต้องเลื่อนทริปเรือเมื่อคลื่นแรง",
    [["ทัวร์ฟูก๊วก 13 โปรแกรม", "/th/phu-quoc"], ["รถรับส่งสนามบิน PQC", "/th/phu-quoc-airport-transfer"]],
  ],
  [
    "south",
    "ไซ่ง่อนและชายฝั่งทางใต้",
    "จากโฮจิมินห์ เลือกได้ทั้งหาดโฮจอมหรือเนินทรายมุยเน่ ถ้าจะต่อเครื่องที่สนามบินลองถั่น ตรวจรหัสสนามบินในตั๋วก่อนนัดรถรับส่ง",
    [
      ["โฮจิมินห์ (ไทย)", "/th/ho-chi-minh"],
      ["โฮจอม (ไทย)", "/th/ho-tram"],
      ["มุยเน่ (ไทย)", "/th/mui-ne"],
      ["ลองถั่น", "https://longthanh.govietstay.com/en"],
    ],
  ],
];

export default function ThaiHome() {
  return (
    <main className={`gvsb ${s.hub}`} lang="th">
      <header className="w top">
        <a className="brand" href="/th">
          <img src="/b/img/logo.webp" alt="" width="44" height="44" />
          <span>
            GoVietStay<small>ทีมท้องถิ่นในเวียดนาม</small>
          </span>
        </a>
        <nav aria-label="เมนูหน้านี้">
          <a href="#etapes">จุดหมาย</a>
          <a href="#experiences">ทัวร์และราคา</a>
          <a href="#tickets">ตั๋วและรถ</a>
          <a href="#guides">คู่มือเที่ยว</a>
          <a href="#ask">สอบถาม</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={whatsapp}>WhatsApp</a>
        </div>
      </header>

      <section className="w hero2">
        <div className="htxt">
          <p className="ey2"><span className="dot" />GoVietStay · ดูแลโดยทีมงานท้องถิ่นในเวียดนาม</p>
          <h1 className="serif">เที่ยวเวียดนามแบบส่วนตัว ในสไตล์ของคุณ</h1>
          <p className="d">อยากเที่ยวดานัง ฮอยอัน เว้ หรือฟูก๊วกกับครอบครัวหรือเพื่อน ๆ? บอกเราว่าอยากไปไหนและมีเวลากี่วัน เราช่วยจัดรถและโปรแกรมให้เหมาะกับทริปของคุณ</p>
          <div className="hcta2">
            <a className="cta wa" href="#experiences">ดูทัวร์และราคา ↓</a>
            <Link className="go" href="/th/request-tour">สอบถามราคาและวันเดินทาง</Link>
          </div>
          <p className={s.note}>ไกด์ภาษาไทยแจ้งได้เมื่อขอ และยืนยันตามวันเดินทางก่อนวางมัดจำ ยังไม่ต้องชำระเงินตอนส่งคำขอ</p>
        </div>
        <HeroPostcard />
      </section>

      <section className="w sec" id="etapes">
        <p className="ey">เลือกจุดหมาย</p>
        <h2>อยากไปที่ไหนในเวียดนาม?</h2>
        <div className={s.grid}>
          {regions.map(([image, title, copy, links]) => (
            <article key={image}>
              <img alt="" loading="lazy" width="640" height="400" src={`/b/img/r-${image}.webp`} />
              <h3>{title}</h3>
              <p>{copy}</p>
              {links.map(([label, url]) => (
                <a key={label} href={url}>
                  {label} {url.startsWith("/th") ? "→" : "· ภาษาอังกฤษ"}
                </a>
              ))}
            </article>
          ))}
        </div>
        <aside className="north">
          <h3>มากับเรือสำราญ?</h3>
          <p>ทางใต้เรารับที่ท่าเรือเฟือกอัน หากตั๋วยังเขียนว่าฟูหมี โปรดเช็กท่าเทียบเรือจริง หากแวะไซ่ง่อน จ่ามมาย หรือฮาลอง แจ้งชื่อเรือ ท่าเรือ และเวลาที่ต้องกลับขึ้นเรือ ทัวร์รับส่งคิดราคาตามคำขอ ตอนนี้ยังไม่มีโปรแกรมฮานอยในแคตตาล็อก</p>
          <a className="go" href="/en/cruise-port-shore-excursions">ดูทัวร์รับจากท่าเรือ · ภาษาอังกฤษ</a>
        </aside>
      </section>

      <section className="w sec" id="th-approved">
        <p className="ey">ราคาที่หน้าภาษาไทยใช้อยู่</p>
        <h2>ทริปยอดนิยม</h2>
        <div className={s.grid}>
          <article>
            <h3>บานาฮิลล์และสะพานมือ</h3>
            <p>ชมสะพานทองคำ เที่ยวสวนสนุกบนภูเขา เลือกวันเดินทางได้</p>
            <p><strong>1,550,000 ดอง / คน</strong></p>
            <a href="/th/ba-na-hills-private-tour">ดูรายละเอียดทัวร์ →</a>
          </article>
          <article>
            <h3>ฮอยอันและเรือกระด้ง</h3>
            <p>ล่องเรือกระด้ง เดินเล่นเมืองเก่า ชมโคมไฟยามเย็น</p>
            <p><strong>1,250,000 ดอง / คน</strong></p>
            <a href="/th/hoi-an-private-tour">ดูรายละเอียดทัวร์ →</a>
          </article>
          <article>
            <h3>แพ็กเกจดานัง 4 วัน 3 คืน</h3>
            <p>เหมาะกับครอบครัวและกลุ่มเพื่อน ปรับแผนเที่ยวได้</p>
            <p><strong>ขอราคาตามจำนวนคน</strong></p>
            <a href="/th/da-nang-private-package-4d3n">ดูรายละเอียดทัวร์ →</a>
          </article>
        </div>
      </section>

      <section className="w sec" id="experiences">
        <p className="ey">ทัวร์จากดานัง ฮอยอัน และฟูก๊วก</p>
        <h2>เตรียมงบเท่าไรดี?</h2>
        <p>ราคาอ้างอิงต่อผู้ใหญ่ เป็นเงินดองเวียดนาม (VND) ไม่ใช่ยอดรวมของทั้งกลุ่ม ทัวร์ร่วมและทัวร์ส่วนตัวแยกป้ายไว้ เด็กให้แจ้งอายุและส่วนสูง ราคารวม ภาษาไกด์ และที่ว่าง ยืนยันก่อนวางมัดจำ</p>
        <p className={s.jump}>
          <a href="#centre">ภาคกลาง ↓</a>
          <a href="#ile">ฟูก๊วก ↓</a>
          <a href="#ask">สอบถาม ↓</a>
        </p>
        <div className={s.lists}>
          {catalogue.map(([area, items], index) => (
            <div key={area} id={index === 0 ? "centre" : "ile"}>
              <h3>{area}</h3>
              {items.map((code) => (
                <Excursion key={code} code={code} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <PracticalServices />

      <section className="w sec" id="guides" aria-labelledby="th-guides">
        <p className="ey">คู่มือและหน้าย่อยภาษาไทย</p>
        <h2 id="th-guides">เจาะลึกทุกเส้นทาง ตั๋ว รถส่วนตัว วีซ่า และ eSIM</h2>
        <p>เลือกดูรายละเอียดเฉพาะจุดหมายและบริการที่คนไทยนิยมจองมากที่สุด ครบทั้งภาคกลาง ฟูก๊วก และภาคใต้</p>
        <div className={s.dirGroups}>
          {THAI_DIRECTORY_GROUPS.map((group) => (
            <div key={group.title} className={s.dirGroup}>
              <h3>{group.title}</h3>
              <div className={s.dirGrid}>
                {group.items.map((item) => (
                  <Link key={item.slug} href={`/th/${item.slug}`} className={s.dirCard}>
                    <strong>{item.label}</strong>
                    <span>{item.desc}</span>
                    <em>อ่านรายละเอียด →</em>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="w sec" id="ask">
        <h2>เลือกหลายทัวร์ก็ได้</h2>
        <p>อยากไปทั้งบานาฮิลล์ ฮอยอัน และเว้? เลือกเที่ยววันไหนก่อนก็ได้ แล้วให้เราช่วยจัดเป็นโปรแกรมเดียวกัน ราคาทัวร์วันเดียวเป็นราคาเริ่มต้นสำหรับโปรแกรมภาษาอังกฤษ ส่วนรถส่วนตัวและไกด์ภาษาไทยแจ้งราคาเมื่อทราบจำนวนคนและวันเดินทาง</p>
        <PublicInquiryForm productCode="TH-PRIVATE-COMBO" productName="เลือกทัวร์ดานัง ฮอยอัน เว้ ฟูก๊วก" sourcePage="/th" locale="th" />
      </section>

      <section className="w sec">
        <h2>ก่อนจองควรรู้อะไรบ้าง?</h2>
        <details>
          <summary>ราคาเหมือนกันทุกกลุ่มไหม?</summary>
          <p>ทัวร์วันเดียวมีราคาอ้างอิงตามโปรแกรมที่ระบุ ส่วนรถส่วนตัวและแพ็กเกจหลายวันคิดราคาตามจำนวนผู้เดินทางและบริการที่เลือก</p>
        </details>
        <details>
          <summary>อยากได้ไกด์ภาษาไทย?</summary>
          <p>แจ้งวันเดินทางก่อน ทีมงานจะตรวจสอบไกด์ภาษาไทยที่ว่างและแจ้งราคาให้ก่อนตัดสินใจ</p>
        </details>
        <details>
          <summary>ยังไม่จองโรงแรมได้ไหม?</summary>
          <p>ได้ แจ้งพื้นที่ที่อยากพักหรือจำนวนห้อง เราช่วยแนะนำตัวเลือกตามงบได้</p>
        </details>
        <details>
          <summary>ส่งคำขอแล้วต้องจ่ายเลยไหม?</summary>
          <p>ยังไม่ต้องชำระเงิน ทีมงานจะตรวจสอบรายละเอียดและยืนยันราคาให้ก่อนจอง</p>
        </details>
      </section>

      <footer className="w sec">
        <h2>เล่าแผนเที่ยวให้เราฟังได้เลย</h2>
        <p>ส่งวันที่เดินทาง เมืองที่อยากไป และจำนวนคน หากต้องการรถรับส่งส่วนตัว โปรดระบุจุดรับและจุดส่ง</p>
        <div className="hcta2">
          <a href={whatsapp} className="cta wa">ทัก WhatsApp</a>
          <a className="go" href="/social">ช่องทางติดต่อทั้งหมด · ภาษาอังกฤษ</a>
          <a href="/">English</a>
        </div>
        <p>GoVietStay · Da Nang · Hoi An · Hue · Phu Quoc</p>
      </footer>
      <RequestDialog />
    </main>
  );
}
