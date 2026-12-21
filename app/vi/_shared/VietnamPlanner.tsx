"use client";
/**
 * Smart Family Travel Planner — công cụ thiết kế chuyến đi cho gia đình (/vi).
 *
 * Dùng đúng hạ tầng hiện có: gợi ý lấy từ đăng ký trang thật (lib/vietnamSeoPages),
 * yêu cầu gửi qua lib/publicInquiryClient → cổng gvs-public-inquiry → Admin.
 * KHÔNG thêm database, API, repository hay hàng đợi lead nào khác.
 *
 * Nguyên tắc về giá: công cụ này không tự tính tổng tiền và không tự tạo giá.
 * Phần nào đã có mức xác thực thì nêu đúng mức đó, phần còn lại ghi là chờ báo giá.
 */
import { useMemo, useState } from "react";
import type { PlannerSuggestion } from "../../../lib/markets/vietnam/hub";
import { sendPublicInquiry } from "../../../lib/publicInquiryClient";
import {
  buildPlannerPlan,
  VI_MAX_GUESTS,
  viGuestCounts,
  viTooManyGuests,
  plannerConcerns,
  plannerCopy,
  plannerDestinations,
  plannerInterests,
  plannerPaces,
  viFormMessages,
  viPhoneDisplay,
  viPhoneHref,
  viZalo,
} from "../../../lib/markets/vietnam/hub";
import s from "./Vietnam2027.module.css";

type Dest = (typeof plannerDestinations)[number]["id"];
type Pace = (typeof plannerPaces)[number]["id"];

export default function VietnamPlanner() {
  const [step, setStep] = useState(1);
  const [dest, setDest] = useState<Dest>("da-nang");
  const [days, setDays] = useState(4);
  const [date, setDate] = useState("");
  const [dateUnknown, setDateUnknown] = useState(false);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [kidsDetail, setKidsDetail] = useState("");
  const [elders, setElders] = useState(0);
  const [pace, setPace] = useState<Pace>("thong-tha");
  const [interests, setInterests] = useState<string[]>([]);
  const [concerns, setConcerns] = useState<string[]>([]);
  const [hotel, setHotel] = useState("");
  const [budget, setBudget] = useState("");
  const [dropped, setDropped] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState("zalo");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");

  const toggle = (list: string[], set: (v: string[]) => void, value: string) =>
    set(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

  const plan = useMemo(
    () => buildPlannerPlan({ destination: dest, pace, days, kids, elders, interests, concerns, budget }),
    [dest, pace, days, kids, elders, interests, concerns, budget],
  );
  const kept = plan.links.filter((x: PlannerSuggestion) => !dropped.includes(x.slug));
  /** Ông bà tính vào người lớn vì Admin không có cột riêng. Xem viGuestCounts. */
  const guests = viGuestCounts({ adults, elders, children: kids });
  const destLabel = plannerDestinations.find((d) => d.id === dest)!.label;
  const paceLabel = plannerPaces.find((p) => p.id === pace)!.label;

  const summaryLines = () => [
    `Điểm đến: ${destLabel}`,
    `Số ngày dự kiến: ${days}`,
    dateUnknown ? "Ngày đi: chưa chốt, nhờ gợi ý" : date ? `Ngày đi: ${date}` : "Ngày đi: chưa điền",
    `Tổng số khách: ${guests.total} người`,
    `Thành viên: ${adults} người lớn${elders ? `, ${elders} ông bà` : ""}${kids ? `, ${kids} bé` : ""}`,
    elders ? `Lưu ý số liệu: ${guests.adults} người lớn gửi sang hệ thống đã gồm ${elders} ông bà, vì bảng yêu cầu chỉ có hai cột người lớn và trẻ em.` : "",
    kids > 0 && kidsDetail.trim() ? `Tuổi/chiều cao của bé: ${kidsDetail.trim()}` : "",
    `Nhịp đi mong muốn: ${paceLabel}`,
    interests.length ? `Cả nhà thích: ${interests.join(", ")}` : "",
    concerns.length ? `Cần lưu ý: ${concerns.join(", ")}` : "",
    hotel.trim() ? `Khách sạn/khu ở: ${hotel.trim()}` : "",
    budget.trim() ? `Ngân sách khách tự nêu: ${budget.trim()}` : "",
    email.trim() ? `Email: ${email.trim()}` : "",
    `Khung lịch công cụ dựng (${plan.days.length} ngày): ${plan.days.map((d) => `${d.label} — ${d.title}`).join(" | ")}`,
    plan.adjustments.length ? `Công cụ đã điều chỉnh: ${plan.adjustments.join(" ")}` : "",
    kept.length ? `Trang khách giữ lại: ${kept.map((x) => x.label).join(" · ")}` : "",
    dropped.length ? `Khách đã bỏ: ${dropped.join(", ")}` : "",
    "Công cụ không tự tính tổng tiền. Cần điều hành xác nhận dịch vụ, ngày và báo giá bằng văn bản.",
    notes.trim(),
  ].filter(Boolean);

  /** Tin nhắn Zalo. Khi đã có mã yêu cầu thì ghi đúng mã đó vào tin nhắn. */
  const zaloMessage =
    (code ? `Chào GoVietStay, mình vừa gửi yêu cầu trên web, mã ${code}. ` : "Chào GoVietStay, ") +
    `nhà mình muốn đi ${destLabel} khoảng ${days} ngày, ${adults} người lớn${kids ? `, ${kids} bé` : ""}${elders ? `, ${elders} ông bà` : ""}. ` +
    `Nhịp đi mong muốn: ${paceLabel}. Nhờ bạn gợi ý lịch và báo tổng tiền cả nhà, ghi riêng phần chưa gồm giúp mình.`;
  const zaloText = encodeURIComponent(zaloMessage);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return setError(viFormMessages.duplicateGuard);
    if (code) return;
    if (!name.trim() || !phone.trim()) return setError(viFormMessages.needBasics);
    if (guests.total < 1 || guests.total > VI_MAX_GUESTS) return setError(viTooManyGuests(guests.total));
    if (kids > 0 && !kidsDetail.trim()) return setError(viFormMessages.needChildInfo);
    if (channel === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()))
      return setError("Nhà mình chọn nhận trả lời qua email nên cần điền một địa chỉ email đúng.");
    if (!consent) return setError(viFormMessages.needConsent);
    setSaving(true);
    setError("");
    try {
      const res = await sendPublicInquiry({
        product_code: dest === "phu-quoc" ? "VI-PLANNER-PHU-QUOC" : "VI-PLANNER-DA-NANG",
        product_name: `Thiết kế chuyến đi gia đình — ${destLabel}`,
        source_page: "/vi#thiet-ke-chuyen-di",
        full_name: name.trim(),
        whatsapp: phone.trim(),
        tour_date: dateUnknown ? "" : date,
        adults: guests.adults,
        children: guests.children,
        email: email.trim(),
        hotel: hotel.trim(),
        details: ["Yêu cầu từ công cụ thiết kế chuyến đi gia đình.", ...summaryLines(),
          `Kênh khách muốn nhận trả lời: ${viFormMessages.channels.find((c) => c.id === channel)?.label || channel}`,
        ].join("\n").slice(0, 2000),
        language: "vi",
        website,
      });
      setCode(res.inquiry_code);
    } catch (err) {
      setError(err instanceof Error && /fetch|network|failed/i.test(err.message) ? viFormMessages.networkFailed : viFormMessages.sendFailed);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className={s.planner} id="thiet-ke-chuyen-di" aria-labelledby="planner-title">
      <div className={s.plannerHead}>
        <p className={s.eyebrow}>{plannerCopy.eyebrow}</p>
        <h2 id="planner-title">{plannerCopy.title}</h2>
        <p>{plannerCopy.intro}</p>
      </div>

      <ol className={s.steps} aria-label="Các bước">
        {[plannerCopy.step1, plannerCopy.step2, plannerCopy.step3].map((label, i) => (
          <li key={label} aria-current={step === i + 1 ? "step" : undefined} data-done={step > i + 1 || undefined}>
            <b>{i + 1}</b>
            {label}
          </li>
        ))}
      </ol>

      {code ? (
        <div className={s.plannerDone} role="status" aria-live="polite">
          <h3>Bên mình nhận được rồi</h3>
          <p>Mã yêu cầu: <strong>{code}</strong></p>
          <p>Đây chưa phải booking. Bên mình xem lịch nhà mình muốn, kiểm tra dịch vụ rồi báo lại tổng tiền và phần chưa gồm bằng văn bản.</p>
          <div className={s.plannerActions}>
            <a className={s.btnZalo} href={`${viZalo}?text=${zaloText}`} target="_blank" rel="noreferrer">Nhắn Zalo kèm mã {code}</a>
            <a className={s.btnCall} href={viPhoneHref}>Gọi {viPhoneDisplay}</a>
          </div>
          <p>Nếu Zalo không tự điền sẵn, nhà mình chép đoạn này gửi sang cũng được:</p>
          <textarea className={s.copyBox} readOnly rows={3} value={zaloMessage} aria-label="Tin nhắn Zalo kèm mã yêu cầu" />
        </div>
      ) : (
        <form className={s.plannerBody} onSubmit={submit} noValidate>
          {step === 1 && (
            <div className={s.stepBox}>
              <fieldset>
                <legend>Nhà mình muốn đi đâu?</legend>
                <div className={s.choiceGrid}>
                  {plannerDestinations.map((d) => (
                    <label key={d.id} className={dest === d.id ? s.on : undefined}>
                      <input type="radio" name="planner-dest" checked={dest === d.id} onChange={() => setDest(d.id)} />
                      <span><b>{d.label}</b><small>{d.blurb}</small></span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className={s.row2}>
                <label>Đi khoảng mấy ngày?
                  <input type="number" min={1} max={14} value={days} onChange={(e) => setDays(Math.max(1, Math.min(14, Number(e.target.value) || 1)))} />
                </label>
                <label>Ngày đi dự kiến
                  <input type="date" value={date} disabled={dateUnknown} onChange={(e) => setDate(e.target.value)} />
                </label>
              </div>
              <label className={s.check}>
                <input type="checkbox" checked={dateUnknown} onChange={(e) => { setDateUnknown(e.target.checked); if (e.target.checked) setDate(""); }} />
                Nhà mình chưa chốt ngày, nhờ bên mình gợi ý
              </label>
              <div className={s.navRow}>
                <button type="button" className={s.next} onClick={() => setStep(2)}>Tiếp tục</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={s.stepBox}>
              <div className={s.row3}>
                <label>Người lớn<input type="number" min={1} max={VI_MAX_GUESTS} value={adults} onChange={(e) => setAdults(Math.max(1, Math.min(VI_MAX_GUESTS - kids - elders, Number(e.target.value) || 1)))} /></label>
                <label>Trẻ em<input type="number" min={0} max={VI_MAX_GUESTS - 1} value={kids} onChange={(e) => setKids(Math.max(0, Math.min(VI_MAX_GUESTS - adults - elders, Number(e.target.value) || 0)))} /></label>
                <label>Ông bà / người lớn tuổi<input type="number" min={0} max={VI_MAX_GUESTS - 1} value={elders} onChange={(e) => setElders(Math.max(0, Math.min(VI_MAX_GUESTS - adults - kids, Number(e.target.value) || 0)))} /></label>
              </div>
              <p className={s.guestTotal}>Tổng cộng {guests.total} khách. Một yêu cầu nhận tối đa {VI_MAX_GUESTS} khách.</p>
              {kids > 0 && (
                <label>Tuổi hoặc chiều cao từng bé
                  <input value={kidsDetail} maxLength={250} onChange={(e) => setKidsDetail(e.target.value)} placeholder="Ví dụ: 2 bé, 4 tuổi 95cm và 9 tuổi 128cm" />
                  <small className={s.hint}>Vé trẻ em ở nhiều điểm tính theo chiều cao, nên bên mình cần số này mới kiểm tra đúng.</small>
                </label>
              )}
              <fieldset>
                <legend>Nhà mình muốn đi kiểu nào?</legend>
                <div className={s.choiceGrid}>
                  {plannerPaces.map((p) => (
                    <label key={p.id} className={pace === p.id ? s.on : undefined}>
                      <input type="radio" name="planner-pace" checked={pace === p.id} onChange={() => setPace(p.id)} />
                      <span><b>{p.label}</b><small>{p.blurb}</small></span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Cả nhà thích gì? (chọn nhiều được)</legend>
                <div className={s.tags}>
                  {plannerInterests.map((x) => (
                    <label key={x} className={interests.includes(x) ? s.on : undefined}>
                      <input type="checkbox" checked={interests.includes(x)} onChange={() => toggle(interests, setInterests, x)} />{x}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Có gì bên mình cần lưu ý không?</legend>
                <div className={s.tags}>
                  {plannerConcerns.map((x) => (
                    <label key={x} className={concerns.includes(x) ? s.on : undefined}>
                      <input type="checkbox" checked={concerns.includes(x)} onChange={() => toggle(concerns, setConcerns, x)} />{x}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className={s.row2}>
                <label>Khách sạn hoặc khu đã đặt (nếu có)<input value={hotel} maxLength={200} onChange={(e) => setHotel(e.target.value)} placeholder="Tên khách sạn hoặc khu vực" /></label>
                <label>Ngân sách dự kiến (không bắt buộc)<input value={budget} maxLength={120} onChange={(e) => setBudget(e.target.value)} placeholder="Ví dụ: khoảng 15 triệu cho cả nhà" /></label>
              </div>
              <div className={s.navRow}>
                <button type="button" className={s.back} onClick={() => setStep(1)}>Quay lại</button>
                <button type="button" className={s.next} onClick={() => setStep(3)}>Xem lịch gợi ý</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={s.stepBox}>
              <div className={s.resultHead}>
                <h3>Lịch gợi ý cho nhà mình</h3>
                <p>{destLabel} · {days} ngày · {guests.total} khách ({adults} người lớn{elders ? `, ${elders} ông bà` : ""}{kids ? `, ${kids} bé` : ""}) · {paceLabel}</p>
              </div>
              {/* Khung lịch dựng theo đúng số ngày, sở thích và lưu ý nhà mình đã chọn. */}
              <ol className={s.planDays}>
                {plan.days.map((d) => (
                  <li key={d.label}>
                    <p className={s.planDayHead}><b>{d.label}</b> {d.title}</p>
                    <ul>
                      {d.blocks.map((b) => (
                        <li key={b.when + b.what}><span>{b.when}</span>{b.what}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              {plan.adjustments.length > 0 && (
                <div className={s.planAdjust}>
                  <p><b>Bên mình đã sửa khung lịch theo những điều nhà mình nói trước:</b></p>
                  <ul>
                    {plan.adjustments.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </div>
              )}

              <p className={s.planRead}>Đọc thêm trang nào thì bấm vào đây. Bỏ bớt mục nào cũng được, bên mình nhận đúng phần nhà mình giữ lại.</p>
              <ul className={s.suggestions}>
                {plan.links.map((x: PlannerSuggestion) => {
                  const off = dropped.includes(x.slug);
                  return (
                    <li key={x.slug} data-off={off || undefined}>
                      <div>
                        <a href={`/vi/${x.slug}`}>{x.label}</a>
                        <small>{x.why}</small>
                      </div>
                      <button type="button" onClick={() => toggle(dropped, setDropped, x.slug)}>{off ? "Thêm lại" : "Bỏ mục này"}</button>
                    </li>
                  );
                })}
              </ul>
              <p className={s.noPrice}>{plan.budgetNote}</p>
              <p className={s.noPrice}>{plannerCopy.noPrice}</p>

              <div className={s.row2}>
                <label>Họ và tên *<input required value={name} maxLength={160} autoComplete="name" onChange={(e) => setName(e.target.value)} placeholder="Nguyễn Văn A" /></label>
                <label>Số điện thoại / Zalo *<input required type="tel" value={phone} maxLength={80} autoComplete="tel" onChange={(e) => setPhone(e.target.value)} placeholder="09xxxxxxxx" /></label>
              </div>
              <div className={s.row2}>
                <label>{viFormMessages.channelLabel}
                  <select value={channel} onChange={(e) => setChannel(e.target.value)}>
                    {viFormMessages.channels.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </label>
                <label>Email {channel === "email" ? "*" : "(nếu muốn nhận bản lịch qua email)"}
                  <input type="email" value={email} maxLength={160} autoComplete="email" required={channel === "email"} onChange={(e) => setEmail(e.target.value)} placeholder="ten@email.com" />
                </label>
              </div>
              <label>Nhà mình muốn nói thêm gì không?<textarea rows={3} maxLength={1000} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ví dụ: muốn nghỉ trưa ở khách sạn, không thích đi bộ nhiều..." /></label>
              <label className={s.check}><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> Tôi đồng ý để GoVietStay dùng thông tin này để tư vấn và báo giá.</label>
              <label className={s.honeypot} aria-hidden="true">Không điền ô này<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              {error && <p className={s.error} role="alert">{error}</p>}
              <div className={s.navRow}>
                <button type="button" className={s.back} onClick={() => setStep(2)}>Quay lại</button>
                <button type="submit" className={s.submit} disabled={saving}>{saving ? "Đang gửi…" : "Gửi yêu cầu tư vấn"}</button>
              </div>
              <div className={s.plannerActions}>
                <a className={s.btnZalo} href={`${viZalo}?text=${zaloText}`} target="_blank" rel="noreferrer">Hoặc nhắn Zalo ngay</a>
                <a className={s.btnCall} href={viPhoneHref}>Gọi {viPhoneDisplay}</a>
              </div>
            </div>
          )}
        </form>
      )}
    </section>
  );
}
