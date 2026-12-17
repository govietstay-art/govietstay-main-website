"use client";
import {useState} from "react";
import {AS_OF,samples} from "../../../lib/revenue-preview/fixtures";
import {project,type Card,type Lane} from "../../../lib/revenue-preview/queue";
import styles from "./revenue.module.css";
const labels:Record<Lane,string>={unanswered:"Chưa trả lời",due:"Đến hạn theo dõi",accepted:"Chờ xác nhận booking",review:"Cần kiểm tra"};
const steps:Record<Lane,string>={unanswered:"Đọc yêu cầu và chuẩn bị phản hồi đầu tiên.",due:"Kiểm tra lần trao đổi gần nhất trước khi nhắc.",accepted:"Xác nhận dịch vụ trước khi tạo booking.",review:"Bổ sung bằng chứng, chưa đánh dấu quá hạn."};
const info = project(samples,AS_OF);
const time = (s:string) => !Number.isFinite(Date.parse(s))?"Chưa xác minh":new Intl.DateTimeFormat("vi-VN",{ timeZone:"Asia/Ho_Chi_Minh",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false }).format(new Date(s));
export default function RevenueBoard({logout}:{logout:()=>void}){
  const [filter,setFilter]=useState<Lane|"all">("all");
  const filters=["all","unanswered","due","accepted","review"] as const;
  const cards=info.cards.filter(c=>filter==="all"||c.lane===filter);
  return <main className={styles.shell}>
    <header className={styles.top}><span>GoVietStay <b>/ Admin</b></span><button type="button" onClick={logout}>Đăng xuất</button></header>
    <div className={styles.intro}><small>BÀN SALES RU/CIS · BẢN THỬ</small><h1>Khách cần chốt hôm nay</h1><p>Ba nhóm cần xử lý, tách riêng các hồ sơ chưa đủ bằng chứng.</p>
    <p className={styles.notice}>Chỉ đọc · Dữ liệu giả lập lúc {time(AS_OF)} (giờ Việt Nam). Đây không phải số liệu kinh doanh thật.</p></div>
    <nav aria-label="Lọc danh sách" className={styles.filters}>{filters.map(k=><button type="button" key={k} aria-pressed={filter===k} onClick={()=>setFilter(k)}>{k==="all"?"Tất cả":labels[k]} <strong>{k==="all"?info.cards.length:info.cards.filter(c=>c.lane===k).length}</strong></button>)}</nav>
    <p className={styles.legend}>{samples.length} bản ghi mẫu · {info.unique} yêu cầu riêng biệt · {info.held} không đưa vào danh sách hành động</p>
    <div aria-live="polite">{(["unanswered","due","accepted","review"] as const).filter(k=>filter==="all"||k===filter).map(k=><section key={k} aria-label={labels[k]} className={styles.lane}>
      <h2>{labels[k]} <span>{cards.filter(c=>c.lane===k).length}</span></h2><p>{steps[k]}</p>
      {cards.filter(c=>c.lane===k).map(c=><Ticket key={c.ticket.id} card={c}/>)}{!cards.some(c=>c.lane===k)&&<p>Không có hồ sơ mẫu trong nhóm này.</p>}
    </section>)}</div>
    <p className={styles.foot}>Không gửi tin, không tạo booking, không ghi nhận thanh toán. Mọi hồ sơ trên màn hình là ví dụ; chưa đấu dữ liệu thật.</p>
  </main>;
}
function Ticket({card}:{card:Card}){
  const t=card.ticket;
  return <details className={styles.ticket}><summary><span className={styles.ref}>{t.id} · {t.source}</span><strong>{t.title}</strong><span>{card.reason}</span><small>Xem hồ sơ mẫu</small></summary>
    <dl><dt>Bản ghi nguồn</dt><dd>{t.source==="Web"?"Web Inquiries":"Leads"} / {t.id} (mẫu)</dd>
      <dt>Báo giá</dt><dd>{({none:"Chưa có",draft:"Bản nháp, chưa gửi",sent:"Đã gửi",accepted:"Khách đã đồng ý"})[t.quote]}</dd>
      {t.sentAt&&<><dt>Gửi lúc</dt><dd>{time(t.sentAt)} ICT</dd></>}{t.acceptedAt&&<><dt>Đồng ý lúc</dt><dd>{time(t.acceptedAt)} ICT</dd></>}
      <dt>Lần theo dõi</dt><dd>{t.nextAt?time(t.nextAt)+" ICT":"Chưa xác minh"}</dd>
      <dt>Giá / tình trạng chỗ</dt><dd>{t.rate==="verified"?"Giá đã kiểm tra":"Cần kiểm tra giá"} · {t.availability==="confirmed"?"Đã xác minh chỗ":"Cần kiểm tra chỗ"}</dd>
      <dt>Booking</dt><dd>{t.booking==="confirmed"?"Đã xác nhận":t.booking==="pending"?"Chưa xác nhận":"Chưa có dữ liệu"}</dd>
      <dt>Thanh toán</dt><dd>{t.payment==="unknown"?"Chưa có bằng chứng":t.payment==="deposit"?"Đã có chứng từ đặt cọc":"Đã có chứng từ thu đủ"}</dd>
    </dl></details>;
}
