import type { ReactNode } from "react";
import { preload } from "react-dom";
import Contact from "../Contact";
import m from "../Market.module.css";
export default function StayFrame({
  children,
  honeymoon = false,
}: {
  children: ReactNode;
  honeymoon?: boolean;
}) {
  const photo = honeymoon ? "guests/hoi-an-lantern-boat-couple" : "phuquoc";
  const src = "/b/img/" + photo + ".webp";
  preload(src, { as: "image", fetchPriority: "high" });
  return (
    <div className={m.market + " arStay"}>
      <div className="arStayHead">
        <a href="/ar">
          <img loading="lazy" src="/b/img/logo.webp" alt="GoVietStay" width="48" height="48" />
        </a>
        <a href="/ar/vietnam-ground-support-checklist">قائمة ما قبل السفر ←</a>
      </div>
      <figure>
        <img
          src={src}
          alt={
            honeymoon ? "نزهة مسائية بالقارب في هوي آن" : "ساحل جزيرة فو كوك"
          }
          fetchPriority="high"
        />
        <figcaption>
          صورة للوجهة فقط. يُؤكّد مكان الإقامة ودرجة الخصوصية والتوفر بشكل منفصل.
        </figcaption>
      </figure>
      {children}
      <Contact
        wa={
          "https://wa.me/84937762607?text=" +
          encodeURIComponent(
            honeymoon
              ? "أود الاستفسار عن رحلة شهر العسل في فيتنام"
              : "أود الاستفسار عن فيلا بمسبح خاص في فو كوك",
          )
        }
      />
    </div>
  );
}
