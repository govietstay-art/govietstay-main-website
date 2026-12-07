"use client";
import {SERVICES,Service,SupplierProfile} from "../../lib/supplierRegistration";
export default function ProfileFields({value,onChange}:{value:SupplierProfile;onChange:(p:SupplierProfile)=>void}){
 const field=(key:keyof SupplierProfile,label:string,required=false,type="text")=><label className="supplier-field">{label}{required?" *":""}<input name={key} type={type} required={required} maxLength={500} value={String(value[key]||"")} onChange={e=>onChange({...value,[key]:e.target.value})}/></label>;
 return <>
  {field("name","Tên cá nhân / đơn vị",true)}{field("contact_name","Người liên hệ",true)}
  {field("phone","Số điện thoại",true,"tel")}
  <label className="supplier-field">Kênh liên hệ *<select name="channel" value={value.channel} onChange={e=>onChange({...value,channel:e.target.value,handle:""})}><option>Zalo</option><option>WhatsApp</option><option>Telegram</option></select></label>
  {field("handle",value.channel==="Telegram"?"Username Telegram":"Số Zalo / WhatsApp (bỏ trống nếu cùng số điện thoại)",value.channel==="Telegram")}
  <fieldset className="supplier-wide"><legend>Nhóm dịch vụ * · Chọn tất cả dịch vụ phù hợp</legend><div className="supplier-choices">{Object.entries(SERVICES).map(([key,label])=><label key={key}><input type="checkbox" name="services" value={key} checked={value.services.includes(key as Service)} onChange={e=>onChange({...value,services:e.target.checked?[...value.services,key as Service]:value.services.filter(x=>x!==key)})}/>{label}</label>)}</div></fieldset>
  {field("service_area","Khu vực hoạt động",true)}
  {field("languages","Ngôn ngữ hỗ trợ")}
  {(value.services.includes("transport")||value.services.includes("jeep")||value.services.includes("cruise")||value.services.includes("hotel"))&&field("capacity","Năng lực: loại xe / tàu, số chỗ hoặc loại phòng")}
  {value.services.includes("guide")&&field("license","Kinh nghiệm hướng dẫn / loại thẻ (không cần số giấy tờ cá nhân)")}
  <details className="supplier-wide"><summary>Thông tin bổ sung · bảng giá và điều kiện hợp tác</summary><div className="supplier-grid">
   {field("website","Website / Google Maps / mạng xã hội",false,"url")}{field("email","Email",false,"email")}
   {field("price_link","Link bảng giá đối tác",false,"url")}
   <label className="supplier-field supplier-wide">Thanh toán, hủy / đổi<textarea name="terms" rows={3} maxLength={3000} value={value.terms} onChange={e=>onChange({...value,terms:e.target.value})}/></label>
   <label className="supplier-field supplier-wide">Giới thiệu, năng lực và ghi chú<textarea name="intro" rows={3} maxLength={3000} value={value.intro} onChange={e=>onChange({...value,intro:e.target.value})}/></label>
  </div></details>
 </>;
}
