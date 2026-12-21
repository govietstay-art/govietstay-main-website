"use client";
import {useMemo,useState,type FormEvent} from "react";
import type {VietnamSeoPage} from "../../../lib/vietnamSeoPages";
import {vietnamBusinessConfig} from "../../../lib/vietnamBusinessConfig";
import {sendPublicInquiry} from "../../../lib/publicInquiryClient";
import vi from "../_shared/Vietnam2027.module.css";
import {
  banaExtraServices,banaTicketNote,banaTicketOptions,viFormMessages,viPhoneDisplay,viPhoneHref,viZaloTemplate,
  VI_MAX_GUESTS,viGuestCounts,viTooManyGuests,
} from "../../../lib/markets/vietnam/hub";

type PriceConfig={sellPrice:number;verified:boolean;publishedPrice?:number};
const prices=vietnamBusinessConfig.prices as unknown as Record<string,PriceConfig>;
const money=(n:number)=>new Intl.NumberFormat("vi-VN").format(n)+"đ";

/**
 * Form yêu cầu tư vấn cho /vi. Dùng lại đúng cổng sendPublicInquiry đang chạy,
 * không thêm API, bảng dữ liệu hay hệ thống nào khác.
 *
 * Sửa lỗi P0 về chọn gói vé Bà Nà (ops-hub #36):
 *  - Tách rõ VÉ (có buffet / không buffet) khỏi DỊCH VỤ THÊM (xe riêng, hướng dẫn viên).
 *  - Chỉ loại vé có mức giá đã xác thực trong vietnamBusinessConfig mới được tạm tính.
 *    Vé không buffet chưa có mức xác thực nên chuyển sang hỏi giá: không tạm tính,
 *    không tự tạo mã sản phẩm mới và tuyệt đối không gửi mã của vé buffet.
 */
export default function VietnamConversion({page}:{page:VietnamSeoPage}){
  const ticketOnly=page.priceKey==="bana";
  const price=page.priceKey?prices[page.priceKey]:undefined;
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [email,setEmail]=useState("");
  const [date,setDate]=useState("");
  const [dateUnknown,setDateUnknown]=useState(false);
  const [adults,setAdults]=useState(2);
  const [children,setChildren]=useState(0);
  const [childInfo,setChildInfo]=useState("");
  const [hotel,setHotel]=useState("");
  const [ticket,setTicket]=useState<"buffet"|"khong-buffet"|"chua-chac">("buffet");
  const [extras,setExtras]=useState<string[]>([]);
  const [channel,setChannel]=useState("zalo");
  const [notes,setNotes]=useState("");
  const [consent,setConsent]=useState(false);
  const [website,setWebsite]=useState("");
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const [inquiryCode,setInquiryCode]=useState("");

  const chosen=banaTicketOptions.find(o=>o.id===ticket)!;
  /** Chỉ tạm tính khi loại vé đang chọn có mức giá đã xác thực. */
  /** Cùng quy tắc với công cụ lịch trình và với RPC gvs_submit_public_inquiry: tổng 1..40. */
  const guests=viGuestCounts({adults,children});
  const adultEstimate=useMemo(()=>chosen.unitPriceVnd?chosen.unitPriceVnd*adults:null,[chosen,adults]);
  const toggleExtra=(id:string)=>setExtras(x=>x.includes(id)?x.filter(y=>y!==id):[...x,id]);

  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(saving){setError(viFormMessages.duplicateGuard);return;}
    if(inquiryCode)return;
    if(!name.trim()||!phone.trim()){setError(viFormMessages.needBasics);return;}
    if(guests.total<1||guests.total>VI_MAX_GUESTS){setError(viTooManyGuests(guests.total));return;}
    if(children>0&&!childInfo.trim()){setError(viFormMessages.needChildInfo);return;}
    if(!consent){setError(viFormMessages.needConsent);return;}
    setSaving(true);setError("");
    try{
      const extraLabels=banaExtraServices.filter(s=>extras.includes(s.id)).map(s=>s.label);
      const detail=[
        "Tổng số khách: "+guests.total+" người ("+adults+" người lớn"+(children?", "+children+" trẻ em":"")+")",
        ticketOnly?"Loại vé khách chọn: "+chosen.label:"Yêu cầu: báo giá tour/dịch vụ theo nhu cầu",
        ticketOnly&&chosen.unitPriceVnd
          ?"Mức vé hiển thị lúc gửi: "+money(chosen.unitPriceVnd)+"/người lớn. Tạm tính vé người lớn: "+money(chosen.unitPriceVnd*adults)+" (chưa gồm trẻ em, xe, hướng dẫn viên)."
          :ticketOnly
            ?"Loại vé này CHƯA có mức giá xác thực trên trang — cần điều hành báo giá theo ngày đi. Không áp mức của vé kèm buffet."
            :(price?.sellPrice?"Mức hiển thị trên trang lúc gửi: từ "+money(price.sellPrice):"Trang này báo giá theo nhóm"),
        extraLabels.length?"Dịch vụ hỏi thêm, báo giá riêng: "+extraLabels.join(", "):"",
        children>0?"Tuổi/chiều cao của bé: "+childInfo.trim():"",
        dateUnknown?"Khách chưa chốt ngày, mong được gợi ý ngày phù hợp.":"",
        "Kênh khách muốn nhận trả lời: "+(viFormMessages.channels.find(c=>c.id===channel)?.label||channel),
        "Cần xác nhận tồn chỗ, ngày sử dụng, giá trẻ em và điều kiện trước khi khách thanh toán.",
        notes.trim(),
      ].filter(Boolean).join("\n").slice(0,2000);
      const result=await sendPublicInquiry({
        // Vé kèm buffet giữ nguyên mã cũ. Các lựa chọn khác dùng mã theo trang,
        // đúng quy ước sẵn có, để không tạo SKU mới và không gửi nhầm mã buffet.
        product_code:ticketOnly&&ticket==="buffet"?"VI-BANA-BUFFET":("VI-"+page.slug.toUpperCase()),
        product_name:ticketOnly?`Bà Nà Hills — ${chosen.label}`:page.h1,
        source_page:"/vi/"+page.slug,
        full_name:name.trim(),
        whatsapp:phone.trim(),
        email:email.trim(),
        tour_date:dateUnknown?"":date,
        adults,
        children,
        hotel:hotel.trim(),
        details:detail,
        language:"vi",
        website,
      });
      setInquiryCode(result.inquiry_code);
    }catch(e){
      setError(e instanceof Error&&/fetch|network|failed/i.test(e.message)?viFormMessages.networkFailed:viFormMessages.sendFailed);
    }finally{setSaving(false);}
  }

  const zaloSample=viZaloTemplate(page.h1.split(":")[0]);

  return <section className="gpay">
    <div className="gprice">
      <div>
        <small>{ticketOnly?"VÉ BÀ NÀ HILLS + BUFFET · KHÁCH VIỆT":"GIÁ THAM KHẢO · KHÁCH VIỆT"}</small>
        <h2>{price?.sellPrice?(ticketOnly?money(price.sellPrice)+"/người lớn":"Từ "+money(price.sellPrice)):"Báo giá theo ngày và nhóm"}</h2>
        <span>{ticketOnly
          ?"Giá công bố là "+money(price?.publishedPrice||1300000)+". Bên mình bán vé cáp treo kèm buffet trưa với giá "+money(price?.sellPrice||1200000)+"/người lớn. Giá này chưa gồm xe và hướng dẫn viên. Bạn gửi ngày đi để mình kiểm tra và xác nhận trước khi thanh toán."
          :"Bạn cho bên mình biết ngày đi và số người, mình sẽ kiểm tra dịch vụ rồi báo giá cụ thể."}</span>
      </div>
      <b>{ticketOnly?"TIẾT KIỆM 100.000Đ SO VỚI GIÁ CÔNG BỐ":"KHÔNG CẦN THANH TOÁN KHI GỬI FORM"}</b>
    </div>

    <div className="gcols">
      {inquiryCode?
        <div className="gform" role="status" aria-live="polite">
          <h3>Đã nhận yêu cầu của bạn</h3>
          <p>Mã yêu cầu: <strong>{inquiryCode}</strong></p>
          <p>Bên mình đã nhận được thông tin và sẽ kiểm tra lại. Đây chưa phải vé đã xuất hoặc đơn được xác nhận.</p>
          <p>Nếu muốn trao đổi nhanh qua Zalo, bạn gửi giúp mã này là bên mình tìm được yêu cầu.</p>
          <a className="gvi-zalo" href={vietnamBusinessConfig.zaloUrl} target="_blank" rel="noreferrer">Mở Zalo GoVietStay</a>
          <a className="gvi-call" href={viPhoneHref}>Gọi {viPhoneDisplay}</a>
        </div>
      :
        <form className="gform" onSubmit={submit} noValidate>
          <h3>{ticketOnly?"Gửi yêu cầu đặt vé Bà Nà + buffet":"Gửi yêu cầu đặt dịch vụ"}</h3>
          <p>Bạn cứ điền thông tin trước, chưa cần thanh toán. Bên mình sẽ kiểm tra chỗ và báo lại giá.</p>

          {ticketOnly&&<fieldset className="gvi-variant">
            <legend>Nhà mình muốn loại vé nào?</legend>
            {banaTicketOptions.map(o=>(
              <label key={o.id} className={ticket===o.id?"on":undefined}>
                <input type="radio" name="loai-ve" value={o.id} checked={ticket===o.id} onChange={()=>setTicket(o.id)}/>
                <span><b>{o.label}</b><i>{o.unitPriceVnd?money(o.unitPriceVnd)+"/người lớn":"Báo giá theo ngày"}</i><small>{o.hint}</small></span>
              </label>
            ))}
            <p className="gvi-variant-note">{banaTicketNote}</p>
            <div className="gvi-extras">
              <b>Hỏi thêm dịch vụ riêng (không cộng vào giá vé)</b>
              {banaExtraServices.map(s=>(
                <label key={s.id}><input type="checkbox" checked={extras.includes(s.id)} onChange={()=>toggleExtra(s.id)}/> {s.label}</label>
              ))}
            </div>
          </fieldset>}

          <div className="gform-grid">
            <label>Họ và tên *<input required maxLength={160} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Nguyễn Văn A"/></label>
            <label>Số điện thoại / Zalo *<input required type="tel" maxLength={80} autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="09xxxxxxxx"/></label>
            <label>Ngày sử dụng {dateUnknown?"":"*"}<input required={!dateUnknown} disabled={dateUnknown} type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
            <label>Email (nếu có)<input type="email" maxLength={160} value={email} onChange={e=>setEmail(e.target.value)}/></label>
            <label>Số người lớn *<input type="number" required min={1} max={VI_MAX_GUESTS} value={adults} onChange={e=>setAdults(Math.max(1,Math.min(VI_MAX_GUESTS-children,Number(e.target.value)||1)))}/></label>
            <label>Số trẻ em<input type="number" min={0} max={VI_MAX_GUESTS-1} value={children} onChange={e=>setChildren(Math.max(0,Math.min(VI_MAX_GUESTS-adults,Number(e.target.value)||0)))}/></label>
            <p className={vi.guestTotal}>Tổng cộng {guests.total} khách. Một yêu cầu nhận tối đa {VI_MAX_GUESTS} khách.</p>
          </div>

          <label className="gvi-check"><input type="checkbox" checked={dateUnknown} onChange={e=>{setDateUnknown(e.target.checked);if(e.target.checked)setDate("");}}/> Nhà mình chưa chốt ngày, nhờ bên mình gợi ý</label>
          {dateUnknown&&<p className="gvi-hint">{viFormMessages.noDateHint}</p>}

          {children>0&&<label>Tuổi hoặc chiều cao từng bé *<input required maxLength={250} value={childInfo} onChange={e=>setChildInfo(e.target.value)} placeholder="Ví dụ: 2 bé 95cm và 125cm"/></label>}

          <label>{viFormMessages.channelLabel}
            <select value={channel} onChange={e=>setChannel(e.target.value)}>
              {viFormMessages.channels.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>

          <label>Khách sạn / khu vực (nếu cần hỗ trợ xe)<input value={hotel} maxLength={200} onChange={e=>setHotel(e.target.value)} placeholder="Đà Nẵng, Hội An hoặc tên khách sạn"/></label>
          <label>Ghi chú<textarea maxLength={1200} rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Ngày giờ mong muốn, yêu cầu thêm..."/></label>
          <label className="gvi-privacy"><input required type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Tôi đồng ý để GoVietStay dùng thông tin này nhằm xử lý yêu cầu và liên hệ xác nhận dịch vụ.</label>
          <label className="gvi-honeypot" aria-hidden="true">Không điền ô này<input tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label>
          {error&&<p role="alert" className="gvi-error">{error}</p>}
          <button type="submit" disabled={saving}>{saving?"Đang gửi…":"Gửi thông tin để bên mình kiểm tra"}</button>
          <p className="gvi-disclaimer">Gửi thông tin chưa phải là đặt vé thành công. Bên mình sẽ xác nhận tình trạng vé, giá và điều kiện trước khi nhận thanh toán.</p>
        </form>}

      <aside className="gqr">
        <small>ZALO HỖ TRỢ TRỰC TIẾP</small>
        <h3>Thích trao đổi qua Zalo hơn?</h3>
        <p>Bạn có thể gửi ngày đi, số người và câu hỏi qua Zalo. Nếu đã điền form, chỉ cần cho bên mình biết mã yêu cầu là được.</p>
        <a className="gvi-zalo" href={vietnamBusinessConfig.zaloUrl} target="_blank" rel="noreferrer">Nhắn Zalo GoVietStay</a>
        <a className="gvi-call" href={viPhoneHref}>Gọi {viPhoneDisplay}</a>
        <details className="gvi-template">
          <summary>Mẫu tin nhắn, bạn sao chép rồi sửa</summary>
          <p>{zaloSample}</p>
        </details>
        {ticketOnly&&<div className="gvi-estimate">
          <strong>Tham khảo cho {adults} người lớn</strong>
          {adultEstimate!==null
            ?<h3>{money(adultEstimate)}</h3>
            :<h3 className="gvi-quote">Báo giá theo ngày đi</h3>}
          {adultEstimate!==null
            ?<p>Đây mới là tổng vé người lớn. Vé trẻ em, xe hoặc hướng dẫn viên chưa tính vào. Bên mình sẽ xác nhận lại theo ngày đi.</p>
            :<p>Loại vé nhà mình chọn chưa có mức cố định trên trang, nên bên mình không tạm tính ở đây. Gửi ngày đi và số khách, bên mình kiểm tra rồi báo lại.</p>}
          <p>Bạn định đi hè 2027? Cứ gửi ngày dự kiến, bên mình kiểm tra giá mới rồi báo lại nhé.</p>
        </div>}
        {inquiryCode&&<p>Đã lưu mã yêu cầu: <strong>{inquiryCode}</strong></p>}
      </aside>
    </div>
  </section>;
}
