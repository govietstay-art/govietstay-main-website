"use client";
import {useState} from "react";
import {validateDraft} from "./training-preview.mjs";

const categories=[["correction","Sửa câu trả lời sai"],["knowledge","Kiến thức mới"],["booking","Kinh nghiệm booking"],["psychology","Tâm lý khách hàng"]];
const checks=["Đã bỏ thông tin nhận dạng khách hàng","Có căn cứ kiểm chứng; không tự suy ra giá hoặc cam kết","Đã chọn phạm vi và ngôn ngữ phù hợp","Có tình huống kiểm thử lại trước khi phát hành"];
const initial={kind:"correction",audience:"staff",language:"vi",question:"",answer:"",source:"",checked:"",reviewBy:"",regression:"",checks:[false,false,false,false]};
export default function TrainingCenter(){
 const [draft,setDraft]=useState(initial);
 const [result,setResult]=useState<string[]|null>(null);
 function update<K extends keyof typeof initial>(key:K,value:(typeof initial)[K]){
  setDraft(old=>({...old,[key]:value,...(key==="checks"?{}:{checks:[false,false,false,false]})}));setResult(null);
 }
 return <section className="gva-card" aria-labelledby="training-heading" style={{maxWidth:960,margin:"0 auto"}}>
  <h2 id="training-heading">GoVietStay AI Training Center</h2>
  <p className="gva-mini">Bản thử nghiệm nội bộ · Chỉ dùng ví dụ giả lập. Không nhập hội thoại thật, thông tin khách hoặc tài chính. Dữ liệu không được lưu, gửi hoặc đưa vào Bot. Rời màn hình sẽ mất bản nháp.</p>
  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,margin:"16px 0"}}>
   {[["08:00","Bổ sung tri thức"],["Trong ngày","Ghi nhận bài học"],["Kiểm duyệt","Đối chiếu & kiểm thử"],["Phát hành","Chưa kết nối"]].map(([title,detail])=><div key={title} className="gva-card"><strong>{title}</strong><p className="gva-mini">{detail}</p></div>)}
  </div>
  <h3>Teach AI · Soạn bài học thử nghiệm</h3>
  <form onSubmit={e=>{e.preventDefault();setResult(validateDraft(draft));}}>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}}>
    <label className="gva-field">Loại bài học<select className="gva-select" value={draft.kind} onChange={e=>update("kind",e.target.value)}>{categories.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
    <label className="gva-field">Phạm vi dự kiến<select className="gva-select" value={draft.audience} onChange={e=>update("audience",e.target.value)}><option value="staff">Nhân viên</option><option value="public">Công khai (cần duyệt)</option><option value="owner">Owner</option></select></label>
    <label className="gva-field">Ngôn ngữ<select className="gva-select" value={draft.language} onChange={e=>update("language",e.target.value)}><option value="vi">Tiếng Việt</option><option value="en">English</option><option value="ru">Русский</option></select></label>
   </div>
   {([["question","Tình huống giả lập"],["answer","Câu trả lời / bài học mong muốn"],["source","Căn cứ hoặc nguồn cần kiểm chứng"],["regression","Tình huống kiểm thử lại và hành vi mong đợi"]] as const).map(([key,label])=><label className="gva-field" key={key}>{label}<textarea className="gva-input" rows={3} maxLength={650} value={draft[key]} onChange={e=>update(key,e.target.value)} style={{width:"100%",boxSizing:"border-box"}}/></label>)}
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}}>
    <label className="gva-field">Ngày kiểm chứng (giả lập)<input className="gva-input" type="date" value={draft.checked} onChange={e=>update("checked",e.target.value)}/></label>
    <label className="gva-field">Hạn kiểm tra lại<input className="gva-input" type="date" value={draft.reviewBy} onChange={e=>update("reviewBy",e.target.value)}/></label>
   </div>
   <p className="gva-mini">Sửa bất kỳ nội dung nào sẽ đặt lại các bước tự kiểm tra. Đây không phải xác nhận của người duyệt.</p>
   <fieldset style={{border:"1px solid #d8e0eb",borderRadius:10,padding:12,margin:"16px 0"}}>
    <legend>Tự kiểm tra bản nháp (không phải phê duyệt)</legend>
    {checks.map((label,i)=><label key={label} style={{display:"flex",gap:8,alignItems:"flex-start",padding:"7px 0"}}><input type="checkbox" checked={draft.checks[i]} onChange={e=>update("checks",draft.checks.map((v,j)=>j===i?e.target.checked:v))}/><span>{label}</span></label>)}
   </fieldset>
   <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
    <button className="gva-btn" type="submit">Kiểm tra bản nháp</button>
    <button className="gva-btn secondary" type="button" onClick={()=>{setDraft(initial);setResult(null);}}>Xóa bản nháp</button>
   </div>
   {result!==null&&<div role="status" style={{marginTop:12}}>{result.length?<ul>{result.map(x=><li key={x}>{x}</li>)}</ul>:<p>Bản nháp đạt điều kiện hình thức. Chưa kiểm chứng nguồn, chưa được phê duyệt, chưa lưu hoặc phát hành.</p>}</div>}
  </form>
  <hr style={{margin:"24px 0",border:0,borderTop:"1px solid #d8e0eb"}}/>
  <h3>Learning History · Theo dõi áp dụng</h3>
  <div className="gva-table-wrap"><table className="gva-table"><thead><tr><th>Chỉ số</th><th>Trạng thái</th></tr></thead><tbody>{["Bài học tiếp nhận","Bài học được duyệt","Bài học đã phát hành","Telegram Bot — phiên bản","Mini App — phiên bản","WhatsApp — phiên bản"].map(x=><tr key={x}><td>{x}</td><td>Chưa có kết nối xác minh</td></tr>)}</tbody></table></div>
  <p className="gva-mini">Giai đoạn tiếp theo: kết nối dữ liệu được phép qua API riêng của Learning Engine hiện có, kiểm duyệt có phân quyền, lưu lịch sử và xác minh phiên bản từng kênh. Không tạo kho dữ liệu thứ hai.</p>
 </section>;
}
