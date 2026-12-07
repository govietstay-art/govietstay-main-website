"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
import {CHALLENGE_MIN_AGE_MS,EMPTY_PROFILE,SupplierProfile,validateProfile} from "../../lib/supplierRegistration";
import ProfileFields from "./ProfileFields";
import "./suppliers.css";
export default function RegistrationForm({updating=false}:{updating?:boolean}){
 const [profile,setProfile]=useState<SupplierProfile>({...EMPTY_PROFILE});
 const [token,setToken]=useState("");
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const [done,setDone]=useState(false);
 useEffect(()=>{if(!updating){setLoading(false);return;}let cancelled=false;
  (async()=>{try{
   const t=window.location.hash.slice(1);if(!t)throw new Error("Link cập nhật không hợp lệ. Vui lòng dùng link riêng đã nhận.");
    const response=await fetch("/api/suppliers/profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:t})});
    const d=await response.json();if(!response.ok)throw new Error(d.error);
    if(!cancelled){setToken(t);setProfile({...EMPTY_PROFILE,...d.profile});}
  }catch(e){if(!cancelled)setError((e as Error).message);}finally{if(!cancelled)setLoading(false);}})();return()=>{cancelled=true;};
 },[updating]);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setError("");setBusy(true);
  try{
   // Read the visible controls at submit time, including browser autofill.
   const fields=new FormData(e.currentTarget);
   const p=validateProfile({...Object.fromEntries(fields),services:fields.getAll("services")});
   const form=new FormData();
   form.set("profile",JSON.stringify(p));
   form.set("edit_token",token);
   form.set("consent",fields.get("consent")==="on"?"true":"false");
   const attachment=fields.get("file");
   if(attachment instanceof File&&attachment.size)form.set("file",attachment);

   for(let attempt=0;attempt<2;attempt++){
    const challengeResponse=await fetch("/api/suppliers/register",{cache:"no-store"});
    const c=await challengeResponse.json();
    if(!challengeResponse.ok)throw new Error(c.error);
    form.set("challenge",c.challenge);
    await new Promise(resolve=>setTimeout(resolve,CHALLENGE_MIN_AGE_MS));
    const res=await fetch("/api/suppliers/register",{method:"POST",body:form});
    const d=await res.json();
    if(res.status===409&&d.code==="CHALLENGE_INVALID"&&attempt===0)continue;
    if(!res.ok)throw new Error(d.error);
    setDone(true);
    break;
   }
  }catch(e){setError((e as Error).message);}finally{setBusy(false);}
 }
 return <main className="supplier-page"><header><a className="supplier-brand" href="https://www.govietstay.com" aria-label="GoVietStay — trang chủ"><Image src="/brand/govietstay-official-logo.jpg" width={56} height={56} alt="" preload /><span>GoVietStay</span></a><span>TRUSTED LOCAL SUPPORT</span></header>
  <div className="supplier-hero"><p>ĐỒNG HÀNH LÂU DÀI</p><h1>{updating?"Cập nhật hồ sơ hợp tác":"Cùng GoVietStay đón những hành trình mới"}</h1><p>Chia sẻ dịch vụ và khu vực hoạt động của anh/chị. GoVietStay sẽ xem xét và trao đổi trực tiếp về cơ hội hợp tác.</p></div>
  {done?<section className="supplier-card" role="status">
   <h2>{updating?"Cảm ơn anh/chị đã cập nhật hồ sơ":"Cảm ơn anh/chị đã chọn kết nối với GoVietStay"}</h2>
   <p>GoVietStay đã nhận {updating?"thông tin cập nhật":"hồ sơ đăng ký"} và sẽ xem xét trước khi trao đổi bước tiếp theo. Rất mong có dịp đồng hành cùng anh/chị để mang đến những trải nghiệm chu đáo cho du khách tại Việt Nam.</p>
   <p>Nếu cần bổ sung thông tin hoặc trao đổi thêm, anh/chị có thể liên hệ anh Thắng qua <strong>+84 93776 2607</strong>.</p>
   <div className="supplier-contact-actions">
    <a href="https://zalo.me/0937762607" target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
    <a href="https://wa.me/84937762607" target="_blank" rel="noopener noreferrer">Nhắn WhatsApp</a>
   </div>
  </section>:
   <section className="supplier-card"><h2>{updating?"Thông tin của anh/chị":"Đăng ký hợp tác"}</h2><p>Không cần tài khoản · Dấu * là thông tin bắt buộc</p>{loading?<p>Đang tải…</p>:<form method="post" onSubmit={submit} className="supplier-grid">
    <ProfileFields value={profile} onChange={setProfile}/>
    <label className="supplier-field supplier-wide">Bảng giá (không bắt buộc) · PDF tĩnh, tối đa 3 MB<input name="file" type="file" accept="application/pdf,.pdf"/>{profile.file_name&&<small>Đã có: {profile.file_name}. Để trống để giữ file.</small>}</label>
    <label className="supplier-consent supplier-wide"><input type="checkbox" name="consent" required/>Tôi đồng ý GoVietStay lưu và sử dụng thông tin này để xét duyệt, liên hệ và quản lý hợp tác. Thông tin liên hệ và bảng giá không được công khai. Tôi có thể yêu cầu sửa hoặc xóa hồ sơ qua GoVietStay.</label>
    <button className="supplier-wide" disabled={busy||(updating&&!token)}>{busy?"Đang gửi…":updating?"Gửi cập nhật để xét duyệt":"Gửi đăng ký hợp tác"}</button>
   </form>}</section>}
  {error&&<p className="supplier-error" role="alert">{error}</p>}
  <footer>Chỉ gửi thông tin của đơn vị mình. Vui lòng không tải lên dữ liệu khách hàng hay giấy tờ cá nhân.</footer>
 </main>;
}
