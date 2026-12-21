import Image from "next/image";
import type { ReactNode } from "react";
import { getVietnamVisuals } from "../../../lib/vietnamVisuals";
import { viPhoneDisplay, viPhoneHref, viZalo } from "../../../lib/markets/vietnam/hub";
import s from "./Vietnam2027.module.css";

/**
 * Hero dùng chung cho cả 31 trang tiếng Việt.
 *
 * Khác bản cũ ở ba điểm, theo góp ý của anh Thắng và bản QA ở PR #229:
 *  1. Trên điện thoại ảnh nằm trong dòng chảy bình thường, KHÔNG phải nền tuyệt đối có lớp phủ tối.
 *     Nhờ vậy khách thấy trọn cảnh và chữ không bao giờ bị cắt khi tiêu đề dài.
 *  2. Chữ đặt trên nền sáng, không đè lên ảnh.
 *  3. Chỉ một nút chính và một nút phụ. Giá và thông tin nhanh chuyển xuống thẻ riêng bên dưới.
 */
export default function VietnamHero({
  slug,
  eyebrow,
  title,
  lead,
  chips = [],
  primary,
  secondary,
  breadcrumb,
  proof,
}: {
  slug: string;
  eyebrow: string;
  /** Giữ nguyên H1 đã được index. Có thể là chuỗi hoặc JSX khi H1 gốc có <em>. */
  title: ReactNode;
  /** Giữ nguyên H2 đã được index. */
  lead: string;
  chips?: string[];
  primary: { href: string; label: string; external?: boolean };
  secondary?: { href: string; label: string; external?: boolean };
  breadcrumb?: { label: string; href: string }[];
  /** Dòng cam kết ngắn đã có từ trước, giữ nguyên từng chữ. */
  proof?: string;
}) {
  const v = getVietnamVisuals(slug);
  const ext = (l?: { external?: boolean }) => (l?.external ? { target: "_blank", rel: "noreferrer" } : {});
  return (
    <section className={`${s.scope} ${s.hero}`} aria-labelledby="vi-hero-title">
      <div className={s.heroInner}>
        <div className={s.heroCopy}>
          {breadcrumb?.length ? (
            <nav className={s.crumbs} aria-label="Đường dẫn">
              {breadcrumb.map((b) => (
                <a key={b.href} href={b.href}>
                  {b.label}
                </a>
              ))}
            </nav>
          ) : null}
          <p className={s.heroEyebrow}>{eyebrow}</p>
          <h1 id="vi-hero-title" className={s.heroTitle}>
            {title}
          </h1>
          <h2 className={s.heroLead}>{lead}</h2>
          {chips.length ? (
            <ul className={s.heroChips}>
              {chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ) : null}
          <div className={s.heroCta}>
            <a className={s.btnPrimary} href={primary.href} {...ext(primary)}>
              {primary.label}
            </a>
            {secondary ? (
              <a className={s.btnSecondary} href={secondary.href} {...ext(secondary)}>
                {secondary.label}
              </a>
            ) : null}
          </div>
          {proof ? <p className={s.heroProof}>{proof}</p> : null}
          <p className={s.heroHelp}>
            Cần hỏi nhanh thì gọi <a href={viPhoneHref}>{viPhoneDisplay}</a> hoặc{" "}
            <a href={viZalo} target="_blank" rel="noreferrer">
              nhắn Zalo
            </a>
            . Bên mình trả lời trong giờ làm việc.
          </p>
        </div>

        <figure className={s.heroFigure}>
          <Image src={v.hero} alt={v.alt} width={1600} height={1066} priority sizes="(max-width: 900px) 100vw, 640px" />
          <figcaption>{v.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
