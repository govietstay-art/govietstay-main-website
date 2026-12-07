"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
import {EMPTY_PROFILE,SupplierProfile,validateProfile} from "../../lib/supplierRegistration";
import ProfileFields from "./ProfileFields";
import "./suppliers.css";
export default function RegistrationForm({updating=false}:{updating?:boolean}){
 const [profile,setProfile]=useState<SupplierProfile>({...EMPTY_PROFILE});
 const [challenge,setChallenge]=useState("");const [token,setToken]=useState("");
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const [done,setDone]=useState(""),[file,setFile]=useState<File|null>(null);
 useEffect(()=>{let cancelled=false;
  (async()=>{try{
   const r=await fetch("/api/suppliers/register",{cache:"no-store"});const c=await r.json();if(!r.ok)throw new Error(c.error);
   if(!cancelled)setChallenge(c.challenge);
   if(updating){const t=window.location.hash.slice(1);if(!t)throw new Error("Link cập nhật không hợp lệ. Vui lòng dùng link riêng đã nhận.");
    const response=await fetch("/api/suppliers/profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:t})});
    const d=await response.json();if(!response.ok)throw new Error(d.error);
    if(!cancelled){setToken(t);setProfile({...EMPTY_PROFILE,...d.profile});}
   }
  }catch(e){if(!cancelled)setError((e as Error).message);}finally{if(!cancelled)setLoading(false);}})();return()=>{cancelled=true;};
 },[updating]);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setError("");setBusy(true);
  try{
   const p=validateProfile(profile),form=new FormData(e.currentTarget);
   form.set("profile",JSON.stringify(p));form.set("challenge",challenge);form.set("edit_token",token);
   form.set("consent",form.get("consent")==="on"?"true":"false");if(file)form.set("file",file);
   const res=await fetch("/api/suppliers/register",{method:"POST",body:form});const d=await res.json();if(!res.ok)throw new Error(d.error);
   setDone(window.location.origin+"/cooperate/update#"+d.edit_token);
  }catch(e){setError((e as Error).message);}finally{setBusy(false);}
 }
 return <main className="supplier-page"><header><a className="supplier-brand" href="https://www.govietstay.com" aria-label="GoVietStay — trang chủ"><Image src="/brand/govietstay-official-logo.jpg" width={56} height={56} alt="" preload /><span>GoVietStay</span></a><span>TRUSTED LOCAL SUPPORT</span></header>
  <div className="supplier-hero"><p>ĐỒNG HÀNH LÂU DÀI</p><h1>{updating?"Cập nhật hồ sơ hợp tác":"Cùng GoVietStay đón những hành trình mới"}</h1><p>Chia sẻ dịch vụ và khu vực hoạt động của anh/chị. GoVietStay sẽ xem xét và trao đổi trực tiếp về cơ hội hợp tác.</p></div>
  {done?<section className="supplier-card"><h2>Đã nhận thông tin — chờ duyệt</h2><p>Cảm ơn anh/chị. Hồ sơ đã được lưu để GoVietStay xem xét. Đăng ký chưa đồng nghĩa với việc xác nhận hợp tác.</p><label className="supplier-field">Link riêng để xem và cập nhật hồ sơ<input readOnly value={done} onFocus={e=>e.target.select()}/></label><button type="button" onClick={()=>navigator.clipboard.writeText(done).catch(()=>setError("Vui lòng chọn và sao chép link ở trên."))}>Sao chép link cập nhật</button><p>Hãy lưu link này và giữ riêng. Link có hiệu lực 90 ngày; GoVietStay có thể cấp lại hoặc thu hồi.</p></section>:
   <section className="supplier-card"><h2>{updating?"Thông tin của anh/chị":"Đăng ký hợp tác"}</h2><p>Không cần tài khoản · Dấu * là thông tin bắt buộc</p>{loading?<p>Đang tải…</p>:<form onSubmit={submit} className="supplier-grid">
    <ProfileFields value={profile} onChange={setProfile}/>
    <label className="supplier-field supplier-wide">Bảng giá (không bắt buộc) · PDF tĩnh, tối đa 3 MB<input name="file" type="file" accept="application/pdf,.pdf" onChange={e=>setFile(e.target.files?.[0]||null)}/>{profile.file_name&&<small>Đã có: {profile.file_name}. Để trống để giữ file.</small>}</label>
    <label className="supplier-honeypot" aria-hidden="true">Fax<input name="company_fax" autoComplete="off" tabIndex={-1}/></label>
    <label className="supplier-consent supplier-wide"><input type="checkbox" name="consent" required/>Tôi đồng ý GoVietStay lưu và sử dụng thông tin này để xét duyệt, liên hệ và quản lý hợp tác. Thông tin liên hệ và bảng giá không được công khai. Tôi có thể yêu cầu sửa hoặc xóa hồ sơ qua GoVietStay.</label>
    <button className="supplier-wide" disabled={busy||!challenge||(updating&&!token)}>{busy?"Đang gửi…":updating?"Gửi cập nhật để xét duyệt":"Gửi đăng ký hợp tác"}</button>
   </form>}</section>}
  {error&&<p className="supplier-error" role="alert">{error}</p>}
  <footer>Chỉ gửi thông tin của đơn vị mình. Vui lòng không tải lên dữ liệu khách hàng hay giấy tờ cá nhân.</footer>
 </main>;
}
