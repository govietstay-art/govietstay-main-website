import Link from "next/link";
import { ticketAttractions } from "../../lib/homeTickets";
import s from "./Hub.module.css";

// Tickets, private car and eSIM/social block for the Thai hub (David 27/12 23:15).
// Prices are copied from the EN homepage sources: lib/homeTickets.ts (listed gate prices,
// quoteOnly rows read "check current price") and the EN "Private car, per vehicle" table in BHome.
const vnToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const vnd = (n: number) => n.toLocaleString("en-US") + " VND";
const CHECK = "ตรวจสอบราคาปัจจุบัน";

// Listed gate price of one named package, with the same rules as EN BTickets:
// quoteOnly or past validUntil -> "check current price".
function listed(title: string, pkg: string) {
  const p = ticketAttractions.find((x) => x.title === title)?.packages.find((x) => x.name === pkg);
  if (!p || p.quoteOnly || !p.officialPrice) return CHECK;
  if (p.validUntil && vnToday() > p.validUntil) return CHECK;
  return vnd(p.officialPrice);
}

const tickets: [string, string, [string, string][]][] = [
  ["บานาฮิลล์และสะพานทองคำ", "ดานัง", [["กระเช้า ผู้ใหญ่", listed("Ba Na Hills & Golden Bridge Tickets", "Cable Car - Adult / International")]]],
  ["โชว์ Hoi An Memories", "ฮอยอัน", [
    ["บัตร Memories Land ผู้ใหญ่", listed("Hoi An Memories Show Tickets", "Memories Land Ticket - Adult")],
    ["โชว์ ที่นั่ง ECO ผู้ใหญ่", listed("Hoi An Memories Show Tickets", "Show ECO Seat - Adult")],
  ]],
  ["VinWonders นามฮอยอัน", "ฮอยอัน / กว๋างนาม", [["บัตรเข้า ผู้ใหญ่", listed("VinWonders Nam Hoi An Tickets", "Entrance Ticket - Adult")]]],
  ["ล่องเรือแม่น้ำฮัน", "ดานัง", [["ผู้ใหญ่", listed("Han River Cruise Tickets", "Han River Cruise - Adult")]]],
  ["พิพิธภัณฑ์ศิลปะ 3 มิติ", "ดานัง", [["ผู้ใหญ่", listed("3D Art Museum Tickets", "3D Art Museum - Adult")]]],
  ["บ่อน้ำพุร้อนนุยถันตาย", "ดานัง", [["แพ็กเกจมาตรฐาน ผู้ใหญ่", listed("Nui Than Tai Hot Springs Tickets", "Standard Package - Adult")]]],
];

const cars: [string, string, string, string][] = [
  ["รับส่งสนามบินดานัง (เที่ยวเดียว)", "150,000", "160,000", "350,000"],
  ["ฮอยอัน (ไป-กลับ)", "550,000", "650,000", "1,000,000"],
  ["บานาฮิลล์ (ไป-กลับ)", "600,000", "700,000", "1,000,000"],
  ["เว้ (ไป-กลับ รวมค่าทางด่วน)", "1,900,000", "2,000,000", "2,800,000"],
];

const waTicket =
  "https://wa.me/84937762607?text=" +
  encodeURIComponent("สวัสดีครับ/ค่ะ ต้องการสอบถามตั๋วเข้าชม สถานที่ วันที่ และจำนวนคนคือ ");
const waCar =
  "https://wa.me/84937762607?text=" +
  encodeURIComponent("สวัสดีครับ/ค่ะ ต้องการรถส่วนตัวหรือรถรับส่งสนามบิน เส้นทาง วันที่ เวลา และจำนวนคนคือ ");

export default function PracticalServices() {
  return (
    <section className="w sec" id="tickets" aria-labelledby="th-tickets">
      <p className="ey">ตั๋ว รถ และ eSIM</p>
      <h2 id="th-tickets">ตั๋วเข้าชม รถส่วนตัว และสิ่งที่ต้องใช้ระหว่างทริป</h2>
      <p>จองเฉพาะตั๋วหรือเฉพาะรถก็ได้ ไม่จำเป็นต้องซื้อเป็นทัวร์ ราคายืนยันอีกครั้งก่อนชำระเงิน</p>
      <div className="prac">
        <div className="card in2">
          <h3>ตั๋วเข้าชม</h3>
          <ul className="tk">
            {tickets.map(([name, place, rows]) => (
              <li key={name}>
                {name}
                <span className={s.tkd}>
                  {place}
                  {rows.map(([label, price]) => (
                    <span key={label}> · {label} {price}</span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <p className="src">ราคาหน้างานอ้างอิงเป็นเงินดองเวียดนาม (VND) อาจเปลี่ยนตามผู้ให้บริการ ทีมงานยืนยันราคาล่าสุดก่อนชำระเงิน</p>
          <p className="tkwa">
            <a className="go" href={waTicket} target="_blank" rel="noopener noreferrer">สอบถามตั๋วทาง WhatsApp →</a>
          </p>
        </div>
        <div className="card in2" id="cars">
          <h3>รถส่วนตัว คิดราคาต่อคัน</h3>
          <p className="mut">ราคารวมต่อคัน เป็นเงินดองเวียดนาม (VND) รวมคนขับและทิป ไป-กลับ ยกเว้นที่ระบุว่าเที่ยวเดียว</p>
          <div className="tw">
            <table className="cars">
              <thead>
                <tr><th>เส้นทาง</th><th>4 ที่นั่ง</th><th>7 ที่นั่ง</th><th>16 ที่นั่ง</th></tr>
              </thead>
              <tbody>
                {cars.map(([route, a, b, c]) => (
                  <tr key={route}>
                    <th>{route}</th>
                    <td data-l="4 ที่นั่ง">{a}</td>
                    <td data-l="7 ที่นั่ง">{b}</td>
                    <td data-l="16 ที่นั่ง">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="src">
            ราคาปี 2026 ต่อคัน ไม่รวมตั๋วเข้าชม เรือ ไกด์ และอาหาร เส้นทางอื่น วันหยุด หรือเวลารอเพิ่ม แจ้งราคาในใบเสนอราคา และยืนยันราคาก่อนรับมัดจำ
          </p>
          <p className={s.links}>
            <a href={waCar} target="_blank" rel="noopener noreferrer">สอบถามรถทาง WhatsApp →</a>
            <Link href="/th/request-tour">ส่งคำขอรถหรือตั๋ว</Link>
            <a href="/travel/da-nang-airport-transfer">รถรับส่งสนามบินดานัง · ภาษาอังกฤษ</a>
            <a href="/travel/da-nang-private-car">คู่มือรถส่วนตัวดานัง · ภาษาอังกฤษ</a>
            <a href="/travel/phu-quoc-airport-transfer-private-car">รถรับส่งสนามบินฟูก๊วก · ภาษาอังกฤษ</a>
          </p>
        </div>
      </div>
      <div className={s.extra}>
        <article className="card">
          <h3>eSIM เวียดนาม</h3>
          <p>เตรียมเน็ตมือถือไว้ก่อนถึงเวียดนาม ดูแพ็กเกจ eSIM และวิธีติดตั้งได้ในหน้า eSIM ของเรา</p>
          <p className={s.links}>
            <Link href="/th/vietnam-esim">คู่มือ eSIM เวียดนาม (ภาษาไทย) →</Link>
            <Link href="/th/vietnam-visa-for-thai">คู่มือวีซ่าเวียดนาม 30 วัน →</Link>
            <a href="/esim">ดูแพ็กเกจ eSIM · ภาษาอังกฤษ</a>
            <a href="/en/free-vietnam-esim">eSIM ฟรีสำหรับผู้มาครั้งแรก · ภาษาอังกฤษ</a>
          </p>
        </article>
        <article className="card">
          <h3>โซเชียลและเรื่องเล่าจากแขกของเรา</h3>
          <p>ดูช่องทางติดต่อทั้งหมดของ GoVietStay รวมถึง LINE และดูรูปกับบันทึกจากแขกที่เคยเที่ยวกับเรา</p>
          <p className={s.links}>
            <a href="/social">ช่องทางติดต่อและโซเชียล · ภาษาอังกฤษ</a>
            <a href="/community">GoVietStay Stories · ภาษาอังกฤษ</a>
          </p>
        </article>
      </div>
    </section>
  );
}
