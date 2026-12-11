import { notFound } from "next/navigation";
import CopyTransferDetails from "../../../components/pay/CopyTransferDetails";
import { vietnamBusinessConfig } from "../../../lib/vietnamBusinessConfig";
import { buildWhatsappInquiryUrl } from "../../../lib/seo/whatsappInquiry";

export const dynamic = "force-dynamic";

// Title, preview and noindex for payment links live in app/pay/layout.tsx so
// they also apply to the "link not found" page.

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ method?: string | string[] }> };


const API = "https://vscffgnxaexestnayvae.supabase.co/functions/v1/booking-payment-public";


type CbrRate = { nominal: number; value: number; date: string };

// CBR publishes RUB per Nominal units of foreign currency, not VND per RUB.
function parseCbrRate(xml: string, code: "VND" | "USD"): CbrRate | null {
  const date = xml.match(/<ValCurs\b[^>]*\bDate=["'](\d{2}\.\d{2}\.\d{4})["']/i)?.[1];
  const entry = xml.match(/<Valute\b[^>]*>[\s\S]*?<\/Valute>/gi)?.find(
    (block) => new RegExp(`<CharCode>\\s*${code}\\s*</CharCode>`, "i").test(block)
  );
  if (!date || !entry) return null;
  const nominal = Number(entry.match(/<Nominal>\s*(\d+)\s*<\/Nominal>/i)?.[1]);
  const value = Number(entry.match(/<Value>\s*([\d.,]+)\s*<\/Value>/i)?.[1]?.replace(",", "."));
  const [day, month, year] = date.split(".").map(Number);
  const stamp = Date.UTC(year, month - 1, day);
  const parsed = new Date(stamp);
  if (parsed.getUTCDate() !== day || parsed.getUTCMonth() !== month - 1 ||
      parsed.getUTCFullYear() !== year || stamp > Date.now() + 86400000 ||
      Date.now() - stamp > 10 * 86400000 ||
      !Number.isFinite(nominal) || nominal <= 0 ||
      !Number.isFinite(value) || value <= 0) return null;
  return { nominal, value, date };
}

async function getCurrencyRates(): Promise<{ vnd: CbrRate | null; usd: CbrRate | null } | null> {
  try {
    const response = await fetch("https://www.cbr.ru/scripts/XML_daily.asp", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return null;
    const xml = await response.text();
    return { vnd: parseCbrRate(xml, "VND"), usd: parseCbrRate(xml, "USD") };
  } catch {
    return null;
  }
}

function rubMoney(value: number) {
  return new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" }).format(value);
}

function money(value: unknown) {
  return new Intl.NumberFormat("en-US").format(Number(value || 0)) + " VND";
}

function dateText(value?: string | null) {
  if (!value) return "\u2014";
  try {
    return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" })
      .format(new Date(`${value}T12:00:00Z`));
  } catch { return value; }
}

export default async function BookingPaymentPage({ params, searchParams }: Props) {
  const { token } = await params;
  if (!/^[a-f0-9]{64}$/i.test(token)) notFound();

  const response = await fetch(`${API}?token=${encodeURIComponent(token)}&format=json`, { cache: "no-store" });
  if (!response.ok) notFound();
  const data = await response.json();
  const active = data.link.status === "active";
  const paid = data.link.status === "paid";
  const requestedVnd = Number(data.link.amount_vnd);
  // Optional per-link PayPal/card fee (payment_links.paypal_fee_percent). Older
  // edge-function responses have no fee fields, which means no fee.
  const paypalFeePercent = Math.max(0, Number(data.payment?.paypal_fee_percent) || 0);
  const paypalFeeVnd = paypalFeePercent > 0 ? Math.max(0, Number(data.payment?.paypal_fee_vnd) || Math.round(requestedVnd * paypalFeePercent / 100)) : 0;
  const { method: rawMethod } = await searchParams;
  const choices = [
    { id: "vnd", title: "VietQR / MB Bank", subtitle: "Vietnamese bank apps · VND" },
    { id: "rub", title: "Оплата в рублях (RUB)", subtitle: "СберБанк · Т-Банк · ВТБ · по согласованию" },
    { id: "transfer", title: "International bank transfer", subtitle: "Wise · Revolut · VND to MB Bank" },
    ...(data.payment.paypal_url ? [{ id: "paypal", title: "PayPal / International card", subtitle: paypalFeePercent > 0 ? `PayPal · eligible Visa / Mastercard · +${paypalFeePercent}% fee` : "PayPal · eligible Visa / Mastercard" }] : []),
  ];
  const selected = choices.find(option => option.id === rawMethod)?.id || "";
  const ru = selected === "rub";
  const vi = selected === "vnd";
  const t = (en: string, russian: string, vietnamese: string) => ru ? russian : vi ? vietnamese : en;
  const rates = active ? await getCurrencyRates() : null;
  const rubRate = rates?.vnd ?? null;
  const dollarRate = rates?.usd ?? null;
  // Cross rate: RUB per VND divided by RUB per USD. Reference only; never alter checkout.
  const usdPerVnd = rubRate && dollarRate && rubRate.date === dollarRate.date
    ? (rubRate.value / rubRate.nominal) / (dollarRate.value / dollarRate.nominal) : null;
  const usdEstimate = (amount: unknown) => {
    const vnd = Number(amount);
    if (usdPerVnd === null || !Number.isFinite(usdPerVnd) || usdPerVnd <= 0 ||
      amount === null || amount === undefined || !Number.isFinite(vnd) || vnd < 0) return null;
    return (vnd === 0 ? "" : "≈ ") + new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(vnd * usdPerVnd) + " USD";
  };
  // Enable only after the exact merchant QR and remote Russian-bank payment route
  // have been approved and verified end to end with MB Bank.
  const rubQrEnabled = process.env.GVS_RUB_VIETQR_VERIFIED === "true" &&
    Number.isFinite(requestedVnd) && requestedVnd > 0 && Boolean(data.payment.vietqr_url);
  const title = paid ? t("Payment received","Оплата получена","Đã nhận thanh toán") : active ? t("Secure your booking","Оплата бронирования","Thanh toán đặt chỗ") : t("Payment link unavailable","Ссылка недоступна","Link thanh toán không khả dụng");

  return (
    <main className="gvsPayWrap">
      <style>{`
        :root{--g:#165f3e;--line:#dce7df;--muted:#64766c}*{box-sizing:border-box}
        body{margin:0;background:linear-gradient(180deg,#edf5ef 0,#f7f9f7 34%,#eef3ef 100%);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#173126}
        .gvsPayWrap{width:min(680px,100%);margin:0 auto;padding:20px 16px 48px}.brand{text-align:center;padding:20px 0 14px}.brand img{display:block;width:min(220px,64vw);height:auto;max-height:76px;object-fit:contain;margin:0 auto 7px}.brand span{display:block;color:var(--muted);font-size:12px;margin-top:3px}
        .card{background:#fff;border:1px solid var(--line);border-radius:24px;box-shadow:0 18px 50px rgba(23,58,40,.09);overflow:hidden}.hero{padding:26px 22px 20px;background:linear-gradient(135deg,#143f2d,#176946);color:white}.safe{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.hero h1{font-size:34px;line-height:1.05;margin:8px 0 9px}.hero p{margin:0;color:#dcebe2;line-height:1.45}.status{display:inline-flex;margin-top:14px;padding:7px 10px;border-radius:999px;background:#fff0bd;color:#6a4b00;font-size:12px;font-weight:900}.status.paid{background:#d8f4e3;color:#155e38}
        .section{padding:20px 22px;border-top:1px solid var(--line)}.bookingCode{font-size:12px;font-weight:900;letter-spacing:.08em;color:var(--g)}.service{font-size:22px;font-weight:900;margin:5px 0 8px}.meta{color:var(--muted);font-size:14px;line-height:1.55}.numbers{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:16px}.num{background:#f6f8f6;border-radius:14px;padding:12px}.num span,.bank span{display:block;color:var(--muted);font-size:11px;text-transform:uppercase;font-weight:700}.num b{display:block;margin-top:4px;font-size:15px}.amount{margin:18px 0 2px;padding:18px;border-radius:18px;background:#fff7df;border:1px solid #f0d997;text-align:center}.amount span{display:block;font-size:12px;color:#785d11;text-transform:uppercase;font-weight:800}.amount b{display:block;font-size:32px;margin-top:4px;color:#5d4607}
        .method{border:1px solid var(--line);border-radius:18px;padding:16px}.methodTop{display:flex;justify-content:space-between;gap:10px}.methodTop b{display:block;font-size:17px}.methodTop span{display:block;font-size:12px;color:var(--muted);margin-top:3px}.pill{background:#e5f4eb;color:#17623e;font-size:11px;font-weight:900;border-radius:999px;padding:6px 8px}.qr{display:block;width:min(100%,430px);height:auto;margin:16px auto;border-radius:14px}.bank{display:grid;gap:8px;background:#f6f8f6;border-radius:13px;padding:12px}.bank b{display:block;margin-top:2px;font-size:14px;word-break:break-word}.hint{font-size:12px;color:var(--muted);line-height:1.5;margin:10px 2px 0}.or{display:flex;align-items:center;gap:10px;color:#87938c;font-size:12px;margin:17px 0}.or:before,.or:after{content:"";height:1px;background:var(--line);flex:1}.paypal,.receipt{display:flex;align-items:center;justify-content:center;text-decoration:none;border-radius:14px;padding:14px 16px;font-weight:900}.paypal{background:#083b78;color:white}.receipt{margin-top:12px;background:#1f9d58;color:white}.revolutSteps{margin:12px 0 13px;padding-left:21px;color:#3b5446;font-size:13px;line-height:1.65}.revolutSteps li{padding:1px 0}.revolutFields{margin-top:14px}.transferCopy{margin-top:13px}.copyTransferButton{display:block;width:100%;background:#176744;color:white;border:0;border-radius:13px;padding:13px 15px;font:inherit;font-size:14px;font-weight:850;cursor:pointer}.copyTransferButton:focus-visible{outline:3px solid #399b6d;outline-offset:3px}.copyNotice{display:block;min-height:18px;margin-top:6px;color:#35634a;font-size:12px;text-align:center}.lock,.footer{text-align:center;color:#64766c;font-size:12px;line-height:1.55}.lock{margin-top:12px}.footer{padding:18px 16px 0}
        .usdSecondary{display:block;font-size:12px;font-weight:650;color:var(--g);margin-top:5px}.usdPrimary{display:block;color:var(--g);font-size:24px;line-height:1.25;margin-top:8px}
        .methodChoice{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 15px;border:1px solid var(--line);border-radius:14px;text-decoration:none;color:inherit;background:white}.methodChoice:hover,.methodChoice:focus-visible{border-color:var(--g);outline:2px solid #c8e4d4}.methodChoice b{display:block;font-size:15px}.methodChoice span{display:block;margin-top:4px;font-size:12px;color:var(--muted)}.methodList{display:grid;gap:9px}.switchMethod{display:inline-block;margin:0 0 14px;color:var(--g);font-size:13px;font-weight:800;text-decoration:underline;text-underline-offset:3px}.trustPanel{background:#f5f8f5;padding:18px 22px;border-top:1px solid var(--line)}.trustPanel h2{font-size:17px;margin:0 0 8px}.trustPanel p{font-size:13px;line-height:1.55;margin:5px 0;color:#3b5446}.trustLinks{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.trustLinks a{border:1px solid #c9ded0;border-radius:10px;padding:9px 12px;font-size:13px;color:var(--g);font-weight:750;text-decoration:none;background:white}.trustLinks a:focus-visible{outline:2px solid var(--g)}.trustPanel .hint{font-size:12px}
        @media(max-width:430px){.gvsPayWrap{padding:8px 8px 32px}.card{border-radius:18px}.hero h1{font-size:30px}.hero,.section{padding-left:17px;padding-right:17px}.numbers{grid-template-columns:1fr}.amount b{font-size:28px}}
      `}</style>
      <div className="brand"><img src="/logo.png" alt="GoVietStay" /><span>Trusted Local Support &bull; Vietnam</span></div>
      <article className="card">
        <header className="hero">
          <div className="safe"><span aria-hidden="true">&#128274;</span> {t("Secure booking payment","Оплата бронирования","Thanh toán đặt chỗ")}</div><h1>{title}</h1>
          <p>{paid ? t("This payment request has been marked as received.","Платёж отмечен как полученный.","Khoản thanh toán đã được ghi nhận.") : active ? t("Review your booking and choose a payment method.","Проверьте бронирование и реквизиты перед оплатой.","Kiểm tra thông tin đặt chỗ và phương thức thanh toán.") : t("Please contact GoVietStay for a new link.","Свяжитесь с GoVietStay для получения новой ссылки.","Liên hệ GoVietStay để nhận link mới.")}</p>
          <div className={`status ${paid ? "paid" : ""}`}>{String(data.link.status).toUpperCase()}</div>
          <p style={{marginTop:12,fontSize:13}}><a href="#govietstay-contact" style={{color:"#fff",textUnderlineOffset:3}}>{t("Verify GoVietStay · Official contacts and reviews","Проверить GoVietStay · Контакты и отзывы","Xác minh GoVietStay · Liên hệ và đánh giá")}</a></p>
        </header>
        <section className="section">
          <div className="bookingCode">{data.booking.booking_code}</div><div className="service">{data.booking.service_name}</div>
          <div className="meta">{data.booking.guest_name} &bull; {dateText(data.booking.tour_date)} &bull; {data.booking.pax} guest(s){data.booking.destination ? ` \u2022 ${data.booking.destination}` : ""}</div>
          <div className="numbers">
            <div className="num"><span>{t("Booking total","Общая стоимость","Tổng booking")}</span><b>{money(data.booking.total_vnd)}</b>{usdEstimate(data.booking.total_vnd) && <small className="usdSecondary">{usdEstimate(data.booking.total_vnd)}</small>}</div><div className="num"><span>{t("Already received","Получено","Đã nhận")}</span><b>{money(data.booking.received_vnd)}</b>{usdEstimate(data.booking.received_vnd) && <small className="usdSecondary">{usdEstimate(data.booking.received_vnd)}</small>}</div>
            <div className="num"><span>{t("Remaining balance","Остаток","Còn lại")}</span><b>{money(data.booking.remaining_vnd)}</b>{usdEstimate(data.booking.remaining_vnd) && <small className="usdSecondary">{usdEstimate(data.booking.remaining_vnd)}</small>}</div><div className="num"><span>{t("Payment purpose","Назначение платежа","Mục đích thanh toán")}</span><b>{String(data.link.purpose).replace(/_/g," ").toUpperCase()}</b></div>
          </div>
          <div className="amount"><span>{t("Amount requested now","Сумма к оплате","Số tiền cần thanh toán")}</span><b>{money(data.link.amount_vnd)}</b>
            {usdEstimate(data.link.amount_vnd) ? <>
              <strong className="usdPrimary">{usdEstimate(data.link.amount_vnd)}</strong>
              <p className="hint">{t("Estimated USD equivalent only. Your original quote and payment provider's final amount remain unchanged.","Ориентировочная сумма в USD. Согласованная цена и итоговая сумма платёжной системы не меняются.","USD chỉ mang tính tham khảo. Giá đã thỏa thuận và số tiền thực tế tại cổng thanh toán không thay đổi.")}</p>
              <p className="hint">{t("Reference cross-rate","Справочный кросс-курс","Tỷ giá chéo tham khảo")}: 1 USD ≈ {new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(1 / usdPerVnd!)} VND · <a href="https://www.cbr.ru/eng/currency_base/daily/" target="_blank" rel="noopener noreferrer">CBR</a> · {rubRate?.date}</p>
            </> : active && <p className="hint">{t("USD estimate temporarily unavailable. The requested VND amount is unchanged.","Оценка в USD временно недоступна. Сумма в VND не изменилась.","Tỷ giá USD tạm thời không khả dụng. Số tiền VND không thay đổi.")}</p>}
          </div>
        </section>
        {active && <section className="section">
          {selected ? <a className="switchMethod" href="?method=all">{t("Change payment method","Другие способы оплаты","Đổi phương thức thanh toán")}</a> : <>
            <h2 style={{fontSize:17,margin:"0 0 12px"}}>Choose your payment method</h2>
            <div className="methodList">{choices.map(option => <a key={option.id} href={`?method=${option.id}`} className="methodChoice"><div><b>{option.title}</b><span>{option.subtitle}</span></div><span aria-hidden="true">›</span></a>)}</div>
          </>}
          {selected === "vnd" && <div className="method"><div className="methodTop"><div><b>VietQR &bull; MB Bank</b><span>Fastest for Vietnam bank apps</span></div><div className="pill">Recommended</div></div>
            <img className="qr" src={data.payment.vietqr_url} alt="VietQR payment QR" />
            <div className="bank"><div><span>Account</span><b>{data.payment.bank_account_name}</b></div><div><span>Account no.</span><b>{data.payment.bank_account_no}</b></div><div><span>Transfer reference</span><b>{data.payment.transfer_reference}</b></div></div>
            <p className="hint">The QR already contains the requested amount and booking reference. Please do not change the reference.</p>
          </div>}
          {selected === "transfer" && <div className="method">
            <div className="methodTop">
              <div><b>Wise / Revolut &bull; International bank transfer</b><span>For Wise, Revolut and other international bank transfer customers</span></div>
              <div className="pill">VND to MB Bank</div>
            </div>
            <ol className="revolutSteps">
              <li>Open your Wise or Revolut app (or your bank) and select a bank transfer to Vietnam (if available for your account).</li>
              <li>Enter the recipient details below and select VND when offered.</li>
              <li>Send exactly <strong>{money(data.link.amount_vnd)}</strong> to the recipient. Review any exchange rate and sending fees before confirming.</li>
              <li>Use the booking reference exactly as shown, then send your transfer confirmation to GoVietStay.</li>
            </ol>
            <div className="bank revolutFields">
              <div><span>Recipient / Beneficiary name</span><b>{data.payment.bank_account_name}</b></div>
              <div><span>Bank</span><b>MB Bank (Military Commercial Joint Stock Bank)</b></div>
              <div><span>Account number</span><b>{data.payment.bank_account_no}</b></div>
              <div><span>SWIFT / BIC (if requested)</span><b>MSCBVNVX</b></div>
              <div><span>Beneficiary address line 1 (if requested)</span><b>01 Le Thanh Nghi Street</b></div>
              <div><span>Address line 2</span><b>Leave blank</b></div>
              <div><span>Postcode / ZIP</span><b>50000</b></div>
              <div><span>City / Region / Country</span><b>Da Nang / Da Nang / Vietnam</b></div>
              <div><span>Currency</span><b>VND (Vietnamese Dong)</b></div>
              <div><span>Amount to recipient</span><b>{money(data.link.amount_vnd)}</b></div>
              <div><span>Transfer reference / Booking code</span><b>{data.payment.transfer_reference}</b></div>
            </div>
            <CopyTransferDetails
              beneficiary={data.payment.bank_account_name}
              accountNumber={data.payment.bank_account_no}
              amountVnd={data.link.amount_vnd}
              reference={data.payment.transfer_reference}
            />
            <p className="hint">Wise and Revolut transfer availability, fees, exchange rates and delivery time vary by sender and route. This is a bank transfer, not a Wise or Revolut checkout. Sending a receipt does not automatically confirm payment; GoVietStay verifies funds received before updating your booking.</p>
          </div>}

          {ru && <div className="method" lang="ru">
            <div className="methodTop">
              <div><b>Оплата в рублях (RUB)</b><span>Международный банковский перевод во Вьетнам</span><span><strong>СберБанк · Т-Банк · ВТБ</strong> — проверьте доступность перевода в вашем банке.</span></div>
              <div className="pill">{rubQrEnabled ? "QR" : "По согласованию"}</div>
            </div>
            <div className="amount">
              <span>Сумма к оплате</span><b>{money(data.link.amount_vnd)}</b>
              {rubRate && Number.isFinite(requestedVnd) && requestedVnd > 0 ? <>
                <span style={{marginTop:12}}>Примерная сумма в рублях</span>
                <b style={{color:"#165f3e"}}>≈ {rubMoney(requestedVnd / rubRate.nominal * rubRate.value)}</b>
                <p className="hint">Курс ЦБ РФ на {rubRate.date}: {rubRate.nominal.toLocaleString("ru-RU")} VND = {rubRate.value.toLocaleString("ru-RU",{maximumFractionDigits:6})} ₽.</p>
              </> : <p className="hint">Курс RUB временно недоступен. Сумма к оплате в VND не изменилась.</p>}
            </div>
            <p className="hint">Курс ЦБ РФ приведён для справки. Итоговая сумма в рублях и возможная комиссия определяются вашим банком. Сумма, которую должен получить GoVietStay, указана в VND.</p>

            <h3 style={{fontSize:16,margin:"16px 0 4px"}}>Как оплатить бронирование из России</h3>
            <ol className="revolutSteps">
              <li>Откройте приложение своего банка и найдите раздел международных переводов во Вьетнам по банковским реквизитам.</li>
              <li>Уточните в банке, доступен ли перевод на указанный ниже счёт MB Bank для оплаты туристических услуг. Перед отправкой согласуйте способ оплаты с GoVietStay.</li>
              <li>Если перевод разрешён и подтверждён обеими сторонами, укажите сумму к зачислению <strong>{money(data.link.amount_vnd)}</strong> в VND. Проверьте курс RUB/VND, комиссию и итоговую сумму к зачислению.</li>
              <li>Введите реквизиты получателя и номер бронирования без изменений. Указывайте фактическое назначение платежа — оплата туристических услуг. Если банк запрашивает дополнительные реквизиты, обратитесь к менеджеру, не вводите данные наугад.</li>
              <li>После согласованного перевода отправьте квитанцию GoVietStay. Бронирование подтверждается после проверки фактического поступления средств.</li>
            </ol>
            <h3 style={{fontSize:16,margin:"16px 0 8px"}}>Банковские реквизиты получателя</h3>
            <p className="hint">Реквизиты предоставлены для проверки доступности перевода. Это счёт в VND, а не российский рублёвый счёт.</p>
            <div className="bank revolutFields">
              <div><span>Получатель (латиницей)</span><b>{data.payment.bank_account_name}</b></div>
              <div><span>Банк получателя</span><b>MB Bank (Military Commercial Joint Stock Bank)</b></div>
              <div><span>Номер банковского счёта</span><b>{data.payment.bank_account_no}</b></div>
              <div><span>SWIFT / BIC (если требуется)</span><b>MSCBVNVX</b></div>
              <div><span>Адрес получателя (если требуется)</span><b>01 Le Thanh Nghi Street</b></div>
              <div><span>Дополнительная строка адреса</span><b>Оставьте пустой</b></div>
              <div><span>Почтовый индекс</span><b>50000</b></div>
              <div><span>Город / регион / страна</span><b>Da Nang / Da Nang / Vietnam</b></div>
              <div><span>Валюта зачисления</span><b>VND (вьетнамские донги)</b></div>
              <div><span>Сумма к зачислению</span><b>{money(data.link.amount_vnd)}</b></div>
              <div><span>Номер бронирования / ссылка на платёж</span><b>{data.payment.transfer_reference}</b></div>
            </div>
            <CopyTransferDetails locale="ru" beneficiary={data.payment.bank_account_name} accountNumber={data.payment.bank_account_no} amountVnd={data.link.amount_vnd} reference={data.payment.transfer_reference} />
            <p className="hint">Не отправляйте рубли напрямую на этот счёт без согласования с банком. Возможность международного перевода, валюта зачисления, требования к документам и комиссии зависят от банков и действующих ограничений.</p>
            {rubQrEnabled ? <>
              <ol className="revolutSteps">
                <li>Откройте приложение вашего банка, поддерживающего оплату по этому QR-коду.</li>
                <li>Отсканируйте QR-код или импортируйте его из изображения, если приложение это позволяет.</li>
                <li>Проверьте получателя, сумму в VND, сумму списания в RUB и комиссию. Не меняйте назначение платежа.</li>
                <li>Подтвердите платёж и отправьте квитанцию GoVietStay. Оплата подтверждается только после поступления средств.</li>
              </ol>
              <img className="qr" src={data.payment.vietqr_url} alt="QR-код для оплаты" />
              <div className="bank"><div><span>Получатель</span><b>{data.payment.bank_account_name}</b></div><div><span>Номер бронирования / назначение платежа</span><b>{data.payment.transfer_reference}</b></div></div>
            </> : <p className="hint"><strong>Перевод из России на этот счёт пока не проверен.</strong> Сначала уточните доступность и условия в своём банке и у GoVietStay. QR для российских банков пока не активирован.</p>}
            <p className="hint">Инструкции банков: <a href="https://www.sberbank.ru/ru/person/remittance_foreign/transfer_bill" target="_blank" rel="noopener noreferrer">СберБанк</a> · <a href="https://www.tbank.ru/bank/help/cross-border/directions/v/vm/" target="_blank" rel="noopener noreferrer">Т-Банк</a> · <a href="https://www.vtb.ru/personal/platezhi-i-perevody/perevody-vo-vjetnam/" target="_blank" rel="noopener noreferrer">ВТБ</a>. Наличие направления «Вьетнам» не гарантирует возможность перевода на этот счёт.</p>
            <p className="hint"><a href="https://www.cbr.ru/currency_base/daily/" target="_blank" rel="noopener noreferrer">Источник курса: Банк России</a></p>
          </div>}
          {selected === "paypal" && data.payment.paypal_url && <>
            {paypalFeePercent > 0 && <div className="bank">
              <div><span>{t("Amount","Сумма","Số tiền")}</span><b>{money(requestedVnd)}</b></div>
              <div><span>{t(`PayPal / card processing fee ${paypalFeePercent}%`,`Комиссия PayPal / карты ${paypalFeePercent}%`,`Phí xử lý PayPal / thẻ ${paypalFeePercent}%`)}</span><b>{money(paypalFeeVnd)}</b></div>
              <div><span>{t("Total charged by PayPal (in USD at checkout)","Итого к оплате через PayPal (в USD при оплате)","Tổng thanh toán qua PayPal (quy ra USD khi thanh toán)")}</span><b>{money(requestedVnd + paypalFeeVnd)}</b></div>
            </div>}
            <a className="paypal" href={data.payment.paypal_url} target="_blank" rel="noopener noreferrer" aria-label="International payment by Visa or Mastercard"><span>PayPal / International Card Payment</span></a>
            {paypalFeePercent > 0 && <p className="hint">{t("The processing fee applies only to PayPal and card payments. Bank transfer (VietQR, Wise, Revolut) has no GoVietStay fee.","Комиссия действует только при оплате через PayPal и картой. За банковский перевод (VietQR, Wise, Revolut) GoVietStay комиссию не берёт.","Phí chỉ áp dụng khi thanh toán qua PayPal hoặc thẻ. Chuyển khoản (VietQR, Wise, Revolut) GoVietStay không thu phí.")}</p>}
          </>}
          {selected && data.payment.whatsapp_receipt_url && <a className="receipt" href={data.payment.whatsapp_receipt_url} target="_blank" rel="noopener noreferrer">{t("I have paid — send receipt on WhatsApp","Я оплатил — отправить квитанцию в WhatsApp","Đã thanh toán — gửi biên nhận qua WhatsApp")}</a>}
          <div className="lock"><span aria-hidden="true">&#128272;</span> {t("GoVietStay never asks for passwords, card PINs or OTP codes.","GoVietStay никогда не запрашивает пароли, PIN-коды или коды из SMS.","GoVietStay không yêu cầu mật khẩu, mã PIN hoặc OTP.")}</div>
        </section>}
        <section id="govietstay-contact" className="trustPanel" aria-label={t("About GoVietStay","О компании GoVietStay","Thông tin GoVietStay")}>
          <h2>GoVietStay — Trusted Local Support</h2>
          <p>{t("Local travel support in Vietnam. A real team is available to help you with your booking and payment questions.","Местная туристическая поддержка во Вьетнаме. Наша команда поможет с бронированием и вопросами оплаты.","Đội ngũ hỗ trợ du lịch tại Việt Nam, đồng hành cùng khách trong quá trình đặt dịch vụ và thanh toán.")}</p>
          <p>Da Nang · Hoi An · Hue · Phu Quoc, Vietnam</p>
          <p><strong>{t("Contact / WhatsApp","Контакт / WhatsApp","Liên hệ / WhatsApp")}:</strong> <a href={`tel:${vietnamBusinessConfig.phone}`}>{vietnamBusinessConfig.phone}</a></p>
          <div className="trustLinks">
            <a href="https://www.govietstay.com" target="_blank" rel="noopener noreferrer">{t("Official website","Официальный сайт","Website chính thức")}</a>
            <a href={vietnamBusinessConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer">{t("Google Maps / Reviews","Отзывы в Google Maps","Google Maps / Đánh giá")}</a>
            <a href={buildWhatsappInquiryUrl()} target="_blank" rel="noopener noreferrer">{t("Contact our team","Связаться с нами","Nhắn WhatsApp")}</a>
          </div>
          <p className="hint">{t("Before paying, verify the booking code and requested amount. We confirm payments only after checking the funds received. Contact us if anything is unclear.","Перед оплатой проверьте номер бронирования и сумму. Мы подтверждаем оплату только после проверки поступления средств. Если есть вопросы, свяжитесь с нами.","Trước khi thanh toán, kiểm tra mã booking và số tiền yêu cầu. Chúng tôi xác nhận khi đã đối soát tiền thực nhận. Vui lòng liên hệ nếu cần hỗ trợ.")}</p>
        </section>
      </article>
      <div className="footer">GoVietStay &bull; Da Nang &bull; Hoi An &bull; Hue &bull; Phu Quoc<br />Payment status is confirmed only after GoVietStay verifies receipt of funds.</div>
    </main>
  );
}