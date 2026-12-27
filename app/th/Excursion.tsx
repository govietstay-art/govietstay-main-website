import { EN_TOUR_BY_CODE } from "../../lib/enTourCatalog";
import s from "./Hub.module.css";
import { TH_TOUR_DETAILS } from "./tourDetailsTh";

const images: Record<string, string> = {
  "DN-BANA": "/b/img/t/ba-na-hills-tour-golden-bridge-from-da-nang-th.webp",
  "HA-NIGHT": "/b/img/t/hoi-an-tours-ancient-town-by-night-lantern-relea-th.webp",
  "HA-MEMORIES": "/b/img/t/da-nang-hoi-an-hoi-an-memories-landmark-show-th.webp",
  "HUE-CITY": "/b/img/t/hue-tours-imperial-city-heritage-journey-th.webp",
  "HUE-TRAIN": "/b/img/t/hue-imperial-heritage-by-train-th.webp",
  "DN-MARBLE": "/b/img/t/marble-mountains-tour-monkey-mountain-discovery-th.webp",
  "HA-BASKET": "/b/img/t/hoi-an-basket-boat-tour-cooking-class-th.webp",
  "HA-CHAM": "/b/img/t/cham-island-speedboat-tour-th.webp",
  "DN-RAFTING": "/b/img/t/hoa-phu-thanh-waterfall-rafting-adventure-th.webp",
  "DN-HAIVAN": "/b/img/t/hai-van-pass-tour-off-road-motorbike-adventure-l-th.webp",
  "DN-FOOD": "/b/img/t/da-nang-tours-food-tour-dragon-bridge-fire-show-th.webp",
  "DN-SUNSET": "/b/img/t/da-nang-sunset-cruise-aphrodite-premium-experien-th.webp",
  "DN-OMAKASE": "/b/img/t/da-nang-omakase-experience-th.webp",
  "DN-ATV": "/b/img/t/jungle-atv-adventure-bbq-party-th.webp",
  "DN-THANTAI": "/b/img/t/nui-than-tai-hot-springs-park-th.webp",
  "PQ-TRIP-2": "/b/img/t/pq-trip-2-fishing-snorkeling-th.webp",
  "PQ-TRIP-3": "/b/img/t/pq-trip-3-three-islands-th.webp",
  "PQ-TRIP-4": "/b/img/t/pq-trip-4-cable-car-three-islands-th.webp",
  "PQ-OPTION-2": "/b/img/t/pq-option-2-sunset-squid-th.webp",
  "PQ-CANO-TRIP": "/b/img/t/pq-cano-trip-speedboat-th.webp",
  "PQ-CABLE-CAR-TRIP": "/b/img/t/pq-cable-car-four-islands-th.webp",
  "PQ-BBQ-TRIP": "/b/img/t/pq-bbq-trip-sunset-th.webp",
  "PQ-LUXURY-TRIP": "/b/img/t/pq-luxury-trip-speedboat-th.webp",
  "PQ-ISLAND-LIFE": "/b/img/t/pq-island-life-th.webp",
  "PQ-CAMPING": "/b/img/t/pq-camping-2d1n-th.webp",
  "PQ-LAND-TOUR-1": "/b/img/t/pq-land-tour-1-south-th.webp",
  "PQ-LAND-TOUR-2": "/b/img/t/pq-north-guests-govietstay.webp",
  "PQ-LAND-TOUR-4": "/b/img/t/pq-land-tour-4-cable-car-south-th.webp",
};

const titles: Record<string, string> = {
  "HA-NIGHT": "ฮอยอันยามค่ำและปล่อยโคม",
  "HUE-CITY": "เว้ เมืองหลวงเก่าและพระราชวัง",
  "DN-BANA": "บานาฮิลล์และสะพานทองคำ",
  "HUE-TRAIN": "เว้โดยรถไฟจากดานัง",
  "DN-MARBLE": "ภูเขาหินอ่อนและเขาลิง",
  "HA-BASKET": "เรือกระด้งฮอยอันและคลาสทำอาหาร",
  "HA-CHAM": "เกาะจามด้วยเรือเร็ว",
  "HA-MEMORIES": "โชว์ Hoi An Memories",
  "DN-HAIVAN": "ไฮวันพาสด้วยมอเตอร์ไซค์",
  "DN-FOOD": "ทัวร์อาหารดานังและล่องเรือสะพานมังกร",
  "DN-THANTAI": "บ่อน้ำพุร้อนนุ้ยถันตาย",
  "DN-RAFTING": "ล่องแก่งน้ำตกฮว่าฟูถั่น",
  "DN-ATV": "ขับรถ ATV ในป่าและบาร์บีคิว",
  "DN-SUNSET": "ล่องเรือชมพระอาทิตย์ตก Aphrodite",
  "DN-OMAKASE": "โอมากาเสะที่ดานัง",
  "PQ-TRIP-3": "สามเกาะด้วยเรือ",
  "PQ-TRIP-2": "ตกปลาและดำน้ำตื้น",
  "PQ-TRIP-4": "สามเกาะและกระเช้า Hon Thom",
  "PQ-OPTION-2": "ตกหมึกยามค่ำ",
  "PQ-CANO-TRIP": "เกาะทางใต้ด้วยเรือเร็ว",
  "PQ-CABLE-CAR-TRIP": "สี่เกาะและกระเช้า Hon Thom",
  "PQ-BBQ-TRIP": "สองเกาะและบาร์บีคิวยามเย็น",
  "PQ-LUXURY-TRIP": "สามเกาะด้วยเรือเร็ว",
  "PQ-ISLAND-LIFE": "วิถีชีวิตบนเกาะ",
  "PQ-CAMPING": "กางเต็นท์ที่เกาะ May Rut Trong 2 วัน 1 คืน",
  "PQ-LAND-TOUR-1": "ทางใต้ของเกาะ 8 จุด",
  "PQ-LAND-TOUR-2": "ทางเหนือของเกาะ พายคายัคและอาหารกลางวัน",
  "PQ-LAND-TOUR-4": "ทางใต้ของเกาะและกระเช้า",
};

const kind: Record<string, string> = {
  "DN-HAIVAN": "ส่วนตัว",
  "DN-ATV": "ส่วนตัว",
  "DN-OMAKASE": "ส่วนตัว",
  "DN-SUNSET": "แพ็กเกจล่องเรือ",
};

const optionLabel: Record<string, string> = {
  morning: "รอบเช้า",
  afternoon: "รอบบ่าย",
  single: "ขับคนเดียว",
  tandem: "ซ้อนท้าย",
  standard: "",
};

export const catalogue: [string, string[]][] = [
  ["ภาคกลาง ดานัง ฮอยอัน เว้", ["HA-NIGHT", "HUE-CITY", "DN-BANA", "HUE-TRAIN", "DN-MARBLE", "HA-BASKET", "HA-CHAM", "HA-MEMORIES", "DN-HAIVAN", "DN-FOOD", "DN-THANTAI", "DN-RAFTING", "DN-ATV", "DN-SUNSET", "DN-OMAKASE"]],
  ["ฟูก๊วก", ["PQ-TRIP-3", "PQ-TRIP-2", "PQ-TRIP-4", "PQ-OPTION-2", "PQ-CANO-TRIP", "PQ-CABLE-CAR-TRIP", "PQ-BBQ-TRIP", "PQ-LUXURY-TRIP", "PQ-ISLAND-LIFE", "PQ-CAMPING", "PQ-LAND-TOUR-1", "PQ-LAND-TOUR-2", "PQ-LAND-TOUR-4"]],
];

function vnd(n: number) {
  return n.toLocaleString("en-US") + " VND";
}

export function priceText(code: string) {
  const tour = EN_TOUR_BY_CODE[code];
  if (tour.mode === "quote") return "สอบถามราคา";
  return tour.options
    .map((o) => [optionLabel[o.id], vnd(o.adult) + " / ผู้ใหญ่"].filter(Boolean).join(" · "))
    .join(" / ");
}

export function Excursion({ code }: { code: string }) {
  const tour = EN_TOUR_BY_CODE[code];
  const title = titles[code];
  const type = kind[code] || "ทัวร์ร่วม";
  const price = priceText(code);
  const d = TH_TOUR_DETAILS[code];
  const message = "สวัสดีครับ/ค่ะ สนใจทัวร์ " + title + " (" + code + ") — " + type + " — " + price + " วันที่เดินทางและจำนวนคน: ";
  const href =
    tour.region === "central"
      ? "#tour-" + code
      : "/tours/phu-quoc?tour=" + encodeURIComponent(code.slice(3).replaceAll("-", " ")) + "#book";
  return (
    <details data-code={code}>
      <summary>
        <img src={images[code]} alt="" loading="lazy" className={s.thumb} />
        {title}
        <small>{type}</small>
        <strong>{price}</strong>
      </summary>
      <div className={s.program}>
        {d ? (
          <>
            {d.summary ? <p className={s.lead}>{d.summary}</p> : null}
            <p className={s.meta}><b>เวลา</b> · {d.duration}</p>
            {d.highlights?.length ? (
              <>
                <h4>ไฮไลต์</h4>
                <ul>{d.highlights.map((x) => <li key={x}>{x}</li>)}</ul>
              </>
            ) : null}
            <h4>โปรแกรม</h4>
            <ol>{d.itinerary.map((x) => <li key={x}>{x}</li>)}</ol>
            <h4>ราคารวม</h4>
            <ul>{d.included.map((x) => <li key={x}>{x}</li>)}</ul>
            {d.notIncluded?.length ? (
              <>
                <h4>ราคาไม่รวม</h4>
                <ul>{d.notIncluded.map((x) => <li key={x}>{x}</li>)}</ul>
              </>
            ) : null}
            {d.childPolicy?.length ? (
              <>
                <h4>เงื่อนไขเด็ก</h4>
                <ul>{d.childPolicy.map((x) => <li key={x}>{x}</li>)}</ul>
              </>
            ) : null}
            {d.note ? <p className={s.meta}>{d.note}</p> : null}
          </>
        ) : null}
        <p className={s.priceLine}>
          {tour.options.map((o) => (
            <span key={o.id}>
              <b>เด็ก{optionLabel[o.id] ? " · " + optionLabel[o.id] : ""}</b>
              {" · "}
              {o.child == null ? "สอบถามราคา" : vnd(o.child)}
              {o.childByQuote ? " เป็นราคาอ้างอิง ขึ้นกับอายุหรือส่วนสูง" : ""}
            </span>
          ))}
        </p>
        <p className={s.fine}>ราคาเป็นเงินดองเวียดนามต่อผู้ใหญ่ ราคาสุดท้าย ที่ว่าง และไกด์ภาษาไทย (มีเมื่อขอ) ยืนยันก่อนวางมัดจำ</p>
      </div>
      <a href={"https://wa.me/84937762607?text=" + encodeURIComponent(message)}>
        ยืนยันราคานี้ทาง WhatsApp
      </a>
      <a href={href}>แบบฟอร์มภาษาอังกฤษ →</a>
    </details>
  );
}
