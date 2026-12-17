"use client";
import {useState} from "react";
import type {ReviewQueue,ReviewSource} from "../../lib/central-intelligence/review";

const labels:Record<ReviewSource,string>={
 owner_consultation_lessons:"Tư vấn và thiết kế lịch trình",
 booking_operational_lessons:"Booking",
 pricing_operational_lessons:"Định giá",
 customer_care_operational_lessons:"Chăm sóc khách hàng"
};
export default function KnowledgeReviewPreview({queue}:{queue:ReviewQueue|null}){
 const [selected,setSelected]=useState<string|null>(null);
 const candidate=queue?.candidates.find(row=>row.id===selected);
 if(!queue)return <div role="status" style={{fontSize:13}}>
  <p><strong>Chưa kết nối nguồn kiểm duyệt staging.</strong></p>
  <p>Không hiển thị dữ liệu giả hoặc số lượng bằng 0 khi nguồn chưa được xác minh.</p>
  <p>Phê duyệt vẫn khóa cho đến khi quyền và nơi lưu quyết định độc lập được nghiệm thu.</p>
 </div>;
 return <div>
   <p style={{fontSize:12,fontWeight:700}}>DỮ LIỆU MẪU STAGING · CHỈ ĐỌC</p>
   <p style={{fontSize:13}}>Số ứng viên mẫu trong phạm vi được phép đọc: {queue.candidates.length}. Không phải hồ sơ thật hoặc kiến thức đã phê duyệt.</p>
   {queue.candidates.length===0?<p>Không có ứng viên trong phạm vi được phép.</p>:<ul style={{paddingLeft:18}}>
     {queue.candidates.map(row=><li key={row.id} style={{marginBottom:8}}><button type="button" aria-pressed={selected===row.id} onClick={()=>setSelected(row.id)} style={{border:"1px solid #8ba29a",borderRadius:6,padding:"6px 8px",textAlign:"left"}}>{labels[row.sourceSet]} · {row.id}</button></li>)}
   </ul>}
   {candidate&&<section aria-label="Chi tiết ứng viên kiểm duyệt" style={{borderTop:"1px solid #dce6e3",paddingTop:8,fontSize:13,overflowWrap:"anywhere"}}>
     <p><strong>Nhóm:</strong> {labels[candidate.sourceSet]}</p>
     <p><strong>Nguồn:</strong> {candidate.provenance}</p>
     <p><strong>Nguyên tắc đề xuất:</strong> {candidate.rule}</p>
     <p><strong>Điều cần kiểm tra:</strong> {candidate.verify}</p>
     <p><strong>Dấu vân tay nội dung:</strong> <code>{candidate.digest}</code></p>
     <p><strong>Phạm vi:</strong> nội bộ; không được xuất ra khách.</p>
     <p><strong>Trạng thái:</strong> Chờ kiểm duyệt. Chưa có quyết định phê duyệt.</p>
     <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
       <button type="button" disabled aria-disabled="true">Yêu cầu chỉnh sửa</button>
       <button type="button" disabled aria-disabled="true">Phê duyệt</button>
     </div>
     <p style={{fontSize:12}}>Chức năng quyết định chưa được kích hoạt.</p>
     <button type="button" onClick={()=>setSelected(null)}>Đóng chi tiết</button>
   </section>}
 </div>;
}
