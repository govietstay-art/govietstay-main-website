/**
 * Các khối THÊM cho trang tiếng Việt. Toàn bộ render phía máy chủ để Google và
 * công cụ tìm kiếm AI đọc được ngay trong HTML, không cần chạy JavaScript.
 *
 * Không khối nào ở đây sửa tiêu đề, mô tả, H1, canonical, hreflang, robots hay
 * bất kỳ câu nào đã được index. Đây hoàn toàn là phần bổ sung.
 */
import type { VietnamSeoPage } from "../../../lib/vietnamSeoPages";
import { getVietnamItinerary } from "../../../lib/vietnamItineraries";
import {
  getSameDestinationLinks,
  getServiceTerms,
  sameDestinationTitle,
  viCommunity,
  viMaps,
  viOperator,
  viPhoneDisplay,
  viPhoneHref,
  viSocial,
  viTrustChecks,
  viZalo,
} from "../../../lib/markets/vietnam/hub";
import s from "./Vietnam2027.module.css";

/** Lịch trình gợi ý theo ngày / khung giờ, kèm phần cần xác nhận và phần tính riêng. */
export function ItineraryBlock({ page }: { page: VietnamSeoPage }) {
  const it = getVietnamItinerary(page.slug);
  if (!it) return null;
  return (
    <section className={`${s.scope} ${s.block}`} id="lich-trinh" aria-labelledby="lich-trinh-title">
      <p className={s.eyebrow}>LỊCH TRÌNH GỢI Ý</p>
      <h2 id="lich-trinh-title">{it.title}</h2>
      <p>{it.note}</p>

      <ol className={s.days}>
        {it.days.map((d) => (
          <li className={s.day} key={d.label}>
            <div className={s.dayHead}>
              <b>{d.label}</b>
              <span>{d.summary}</span>
            </div>
            <ul className={s.stops}>
              {d.stops.map((st) => (
                <li className={s.stop} key={st.title}>
                  {st.time ? <span className={s.stopTime}>{st.time}</span> : <span className={s.stopTime}>Gợi ý</span>}
                  <span className={s.stopTitle}>{st.title}</span>
                  <p className={s.stopDetail}>{st.detail}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className={s.twoCols}>
        <div className={s.listCard}>
          <b>Bên mình xác nhận theo ngày đi</b>
          <ul>{it.toConfirm.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className={s.listCard}>
          <b>Tính riêng, không nằm trong mức hiển thị</b>
          <ul>{it.separate.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>

      <div className={s.famNotes}>
        <div className={s.famNote}>
          <b>ĐI CÙNG BÉ NHỎ</b>
          <span>{it.kids}</span>
        </div>
        <div className={s.famNote}>
          <b>ĐI CÙNG ÔNG BÀ</b>
          <span>{it.elders}</span>
        </div>
      </div>

      <p className={s.note}>
        Khung giờ trên là gợi ý để nhà mình hình dung, chưa phải giờ đón đã chốt. Bên mình xác nhận giờ
        và chương trình cuối cùng bằng văn bản trước khi nhà mình thanh toán.
      </p>
    </section>
  );
}

/** Điều kiện đúng loại dịch vụ của trang này. */
export function ServiceTermsBlock({ page }: { page: VietnamSeoPage }) {
  const t = getServiceTerms(page);
  return (
    <section className={`${s.scope} ${s.block}`} aria-labelledby="dieu-kien-title">
      <p className={s.eyebrow}>ĐIỀU KIỆN THEO LOẠI DỊCH VỤ</p>
      <h2 id="dieu-kien-title">{t.label}: thanh toán và đặt cọc</h2>
      <p>{t.text}</p>
      {t.seeAlso ? (
        <p>
          <a href={t.seeAlso.href}>{t.seeAlso.label} →</a>
        </p>
      ) : null}
      <p className={s.note}>
        Mức cọc và điều kiện không đổi theo trang. Trang nào bán dịch vụ nào thì áp đúng điều kiện của
        dịch vụ đó, và bên mình gửi lại bằng văn bản trước khi nhà mình chuyển khoản.
      </p>
    </section>
  );
}

/** Khối kiểm chứng — trả lời trực tiếp nỗi lo lừa đảo và phát sinh chi phí. */
export function TrustBlock() {
  return (
    <section className={`${s.scope} ${s.block}`} id="kiem-chung" aria-labelledby="kiem-chung-title">
      <p className={s.eyebrow}>TRƯỚC KHI CHUYỂN BẤT KỲ KHOẢN NÀO</p>
      <h2 id="kiem-chung-title">Cách kiểm tra GoVietStay là thật</h2>
      <p>
        Nhà mình nên kiểm tra kỹ trước khi đặt cọc cho bất kỳ bên nào, kể cả bên mình. Dưới đây là những
        thứ nhà mình tự đối chiếu được ngay.
      </p>
      <div className={s.trustGrid}>
        {viTrustChecks.map((c) => (
          <div className={s.trustCard} key={c.title}>
            <b>{c.title}</b>
            <span>{c.text}</span>
            {c.cta ? (
              <a href={c.cta.href} {...(c.cta.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                {c.cta.label} →
              </a>
            ) : null}
          </div>
        ))}
      </div>

      <div className={s.twoCols} style={{ marginTop: 18 }}>
        <div className={s.listCard}>
          <b>Người phụ trách</b>
          <p className={s.stopDetail}>
            <strong>{viOperator.name}</strong> — {viOperator.role}. {viOperator.intro}
          </p>
          <ul>
            {viOperator.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label} →</a>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.listCard}>
          <b>Liên hệ trực tiếp</b>
          <ul>
            <li><a href={viPhoneHref}>Gọi {viPhoneDisplay}</a></li>
            <li><a href={viZalo} target="_blank" rel="noreferrer">Nhắn Zalo {viPhoneDisplay}</a></li>
            <li><a href={viMaps} target="_blank" rel="noreferrer">Hồ sơ Google Maps và đánh giá</a></li>
            <li><a href={viSocial}>Kênh chính thức của GoVietStay</a></li>
            <li><a href={viCommunity}>GoVietStay Stories</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Liên kết sang các trang cùng điểm đến. Khối thêm, không thay liên kết cũ. */
export function SameDestinationBlock({ page }: { page: VietnamSeoPage }) {
  const links = getSameDestinationLinks(page);
  if (!links.length) return null;
  return (
    <section className={`${s.scope} ${s.block}`} aria-labelledby="cung-diem-den-title">
      <p className={s.eyebrow}>CÙNG CHUYẾN NÀY</p>
      <h2 id="cung-diem-den-title">{sameDestinationTitle(page.destination)}</h2>
      <p>Những trang dưới đây cùng điểm đến với trang nhà mình đang xem, để khỏi phải đi vòng qua trang khác.</p>
      <div className={s.clusterGrid}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            <b>{l.label}</b>
            <small>{l.hint}</small>
          </a>
        ))}
      </div>
      <p className={s.note}>
        <a href="/vi">← Về trang Việt Nam của GoVietStay</a>
      </p>
    </section>
  );
}

/** Hàng nút gọi / Zalo, dùng ở cả hub và trang con. */
export function ContactRow({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`${s.scope} ${s.contactRow}`}>
      <a className={s.btnCall} href={viPhoneHref}>Gọi {viPhoneDisplay}</a>
      <a className={s.btnZalo} href={viZalo} target="_blank" rel="noreferrer">Nhắn Zalo</a>
      {compact ? null : <a className={s.btnGhost} href={viSocial}>Kênh chính thức</a>}
    </div>
  );
}
