"use client";
import s from "./portal.module.css";

const BENEFITS: [string, string, string][] = [
  ["🌏", "Đến với khách của GoVietStay", "GoVietStay lo tour khắp Việt Nam cho khách Nga, Ý, Đức và nhiều nước khác. Chỗ ở đã duyệt có thể được GoVietStay giới thiệu cho khách đang cần nơi nghỉ."],
  ["📱", "Điền ngay trên điện thoại", "Bước đầu chỉ 7 thông tin, khoảng 2 phút. Ảnh tự thu nhỏ khi tải lên. Làm dở, mai mở lại vẫn còn."],
  ["✅", "Góp ý từng mục, không làm lại", "GoVietStay xem và ghi rõ mục nào cần bổ sung. Anh/chị chỉ sửa đúng mục đó."],
  ["📅", "Lịch trống do anh/chị giữ", "Bấm vào ngày để mở bán hoặc khóa ngày, bất cứ lúc nào, không phải chờ duyệt lại."],
  ["🔒", "Hồ sơ riêng tư", "Chỉ anh/chị và đội duyệt GoVietStay xem được hồ sơ và ảnh."],
];
const HOW = ["Thông tin chính", "Phòng hoặc căn", "Ảnh", "Giá và lịch trống", "Gửi để GoVietStay xem"];

export default function Welcome({ onStart, onSignIn, signedIn }: { onStart: () => void; onSignIn: () => void; signedIn: boolean }) {
  return (
    <div className={s.welcome} data-testid="welcome">
      <section className={s.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hotels-boutique-stay.webp" alt="Ảnh minh họa: phòng ngủ villa mở ra hồ bơi riêng giữa vườn" width={1600} height={900} />
        <small className={s.credit}>Ảnh minh họa</small>
        <div className={s.heroText}>
          <p className={s.kicker}>GoVietStay Stay Alliance 2027</p>
          <h1>Đưa villa, homestay của anh/chị đến khách du lịch của GoVietStay</h1>
          <p>Điền hồ sơ chỗ ở ngay trên điện thoại. Chưa cần tài khoản để bắt đầu.</p>
          <div className={s.heroCta}>
            <button className={`${s.btn} ${s.big}`} onClick={onStart} data-testid="start">Bắt đầu với chỗ ở của tôi</button>
            {!signedIn && <button className={s.linkBtn} onClick={onSignIn} data-testid="have-account">Tôi đã gửi hồ sơ trước đây · nhận link đăng nhập</button>}
          </div>
        </div>
      </section>

      <section className={s.benefits} aria-label="Vì sao tham gia">
        {BENEFITS.map(([icon, title, text]) => (
          <div key={title} className={s.benefit}><span aria-hidden="true">{icon}</span><div><b>{title}</b><p>{text}</p></div></div>
        ))}
      </section>

      <section className={s.card} aria-label="Các bước">
        <h2 className={s.h}>5 bước, làm theo thứ tự nào cũng được</h2>
        <ol className={s.how}>{HOW.map(h => <li key={h}>{h}</li>)}</ol>
        <p className={s.hint}>Khi gửi, anh/chị chỉ cần email để nhận link đăng nhập. Không cần nhớ mật khẩu.</p>
        <button className={`${s.btn} ${s.big}`} onClick={onStart}>Bắt đầu</button>
      </section>
    </div>
  );
}
