"use client";
import {useState} from "react";

// Synthetic UX fixtures only. Never treat these as real records, approvals or a second knowledge store.
const fixtures=[
 {id:"sample-consultation",revision:"1",scope:"Tư vấn",source:"Tình huống minh họa — không phải quyết định đã xác minh của Founder",rule:"Đề xuất lịch trình phù hợp với nhu cầu nghỉ ngơi đã được khách xác nhận.",verify:"Xác minh thời gian di chuyển và khả năng tiếp cận trước khi cam kết."},
 {id:"sample-care",revision:"1",scope:"Chăm sóc khách",source:"Tình huống minh họa — không phải phản hồi thực tế của khách",rule:"Ghi nhận bất tiện khi khách báo xe đến trễ; chỉ thông báo ETA đã xác minh.",verify:"Kiểm tra điều phối thực tế, không tự nhận đã liên hệ tài xế."}
] as const;
export default function KnowledgeReviewPreview(){
 const [selected,setSelected]=useState<string|null>(null);
 const candidate=fixtures.find(row=>row.id===selected);
 return <div>
   <p style={{fontSize:12,fontWeight:700}}>DỮ LIỆU MẪU STAGING — KHÔNG PHẢI HỒ SƠ THẬT</p>
   <p style={{fontSize:13}}>Xem trước quy trình kiểm duyệt từng bài học; chưa có quyền duyệt, từ chối hoặc đưa vào Bot.</p>
   <ul style={{paddingLeft:18}}>
     {fixtures.map(row=><li key={row.id} style={{marginBottom:8}}><button type="button" aria-pressed={selected===row.id} onClick={()=>setSelected(row.id)} style={{border:"1px solid #8ba29a",borderRadius:6,padding:"6px 8px",textAlign:"left"}}>{row.scope} · Chờ kiểm duyệt mẫu</button></li>)}
   </ul>
   {candidate&&<section aria-label="Chi tiết ứng viên mẫu" style={{borderTop:"1px solid #dce6e3",paddingTop:8,fontSize:13}}>
     <p><strong>Phiên bản mẫu:</strong> {candidate.revision}</p>
     <p><strong>Nguồn:</strong> {candidate.source}</p>
     <p><strong>Nguyên tắc đề xuất:</strong> {candidate.rule}</p>
     <p><strong>Điều cần kiểm tra:</strong> {candidate.verify}</p>
     <p><strong>Phạm vi:</strong> nội bộ; không được xuất ra khách.</p>
     <p><strong>Quyết định:</strong> chưa có. Chờ xác minh nguồn phê duyệt độc lập và lưu phiên bản nội dung chính xác.</p>
     <button type="button" onClick={()=>setSelected(null)}>Đóng chi tiết</button>
   </section>}
 </div>;
}
