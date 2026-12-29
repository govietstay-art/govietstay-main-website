"use client";
import {useRef,useState,type FormEvent} from "react";
import {actions,addHandoff,emptyInput,handoffBrief,handoffKey,ictDate,intents,needs,owners,restoreHandoffs,selectHandoffs,type Campaign,type Handoff,type Input} from "../../../lib/revenue-preview/handoff";
import styles from "./marketing.module.css";

const messages={
 campaign:"Chọn một bản marketing đã sẵn sàng.",
 confirmed:"Chỉ ghi khi khách mẫu đã chủ động hỏi. Lượt xem, bình luận chung và bài sẵn sàng không phải khách hỏi.",
 ref:"Dùng mã yêu cầu mẫu dạng DEMO-PQ001.",
 intent:"Chọn loại yêu cầu khách đã chủ động hỏi.",
 need:"Chọn một nhu cầu cụ thể.",
 owner:"Chọn đúng một người phụ trách mẫu.",
 action:"Chọn việc làm tiếp.",
 due:"Chọn ngày đến hạn hợp lệ từ hôm nay (giờ Việt Nam).",
 duplicate:"Mã yêu cầu đã có. Không tạo thêm bàn giao trùng.",
 limit:"Đã đủ 30 bàn giao mẫu trong tab này.",
};
function loadRows(){
 try{return restoreHandoffs(sessionStorage.getItem(handoffKey));}
 catch{return [];}
}
const choices=(options:readonly string[])=>[<option key="" value="">Chọn…</option>,...options.map(item=><option key={item}>{item}</option>)];
export default function SalesHandoffDesk({campaign}:{campaign:Campaign|null}){
 const [rows,setRows]=useState(loadRows);
 const [recordFilter,setRecordFilter]=useState("");
 const [dueFilter,setDueFilter]=useState("");
 const [localOnly,setLocalOnly]=useState(false);
 const [notice,setNotice]=useState("");
 const [copied,setCopied]=useState<{ref:string;text:string}|null>(null);
 const list=useRef(rows);
 const results=selectHandoffs(rows,recordFilter,dueFilter);
 function save(source:Campaign,input:Input){
  const result=addHandoff(list.current,source,input);
  if(!result.ok){setNotice(messages[result.why]);return false;}
  const next=[...list.current,result.record];
  list.current=next;setRows(next);setNotice("Đã thêm bàn giao mẫu: "+result.record.ref+".");setCopied(null);
  setRecordFilter("");setDueFilter("");
  try{sessionStorage.setItem(handoffKey,JSON.stringify(next));}
  catch{setLocalOnly(true);}
  return true;
 }
 async function copy(row:Handoff){
  const text=handoffBrief(row);
  setCopied(null);
  try{await navigator.clipboard.writeText(text);setNotice("Đã sao chép tóm tắt "+row.ref+"; chưa gửi.");}
  catch{setCopied({ref:row.ref,text});setNotice("Không có quyền clipboard. Sao chép nội dung bên dưới.");}
 }
 return <section className={styles.desk+" "+styles.salesDesk} aria-labelledby="sales-handoff-heading">
  <div className={styles.heading}><small>BOS · BÀN GIAO THỬ</small><h2 id="sales-handoff-heading" tabIndex={-1}>Khách hỏi mẫu từ Marketing</h2>
   <p>Chỉ ghi yêu cầu khách chủ động hỏi kèm nhu cầu cụ thể. Không tạo khách từ lượt xem, bài sẵn sàng hay bình luận chung.</p>
  </div>
  <p className={styles.storage}>{localOnly?"Trình duyệt chặn lưu; bàn giao chỉ tồn tại đến khi tải lại.":"Chỉ lưu trong phiên tab, xóa khi đăng xuất. Không đồng bộ, không nhắc tự động."} Không nhập dữ liệu khách thật.</p>
  {campaign?<InquiryForm key={campaign.id} campaign={campaign} save={input=>save(campaign,input)}/>:<p className={styles.notice}>Để ghi yêu cầu mới, mở <b>Marketing & bàn giao</b>, đánh dấu một bài sẵn sàng và chọn <b>Ghi khách hỏi mẫu</b>.</p>}
  <p className={styles.feedback} role="status">{notice}</p>
  <div className={styles.panel+" "+styles.salesResults} aria-label="Danh sách bàn giao mẫu">
   <h3>Bàn giao đã lưu trong tab</h3>
   <div className={styles.pair}>
    <label>Lọc người phụ trách<select value={recordFilter} onChange={e=>{setRecordFilter(e.target.value);setCopied(null);}}><option value="">Tất cả</option>{owners.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Lọc theo hạn<select value={dueFilter} onChange={e=>{setDueFilter(e.target.value);setCopied(null);}}><option value="">Tất cả</option><option value="due">Đến hạn / quá hạn</option><option value="upcoming">Sắp tới</option></select></label>
   </div>
   <p className={styles.notice}>{results.length} / {rows.length} bàn giao mẫu</p>
   {!results.length?<p>Không có bàn giao trong bộ lọc này.</p>:<ul className={styles.salesList}>{results.map(row=><li key={row.ref}>
    <h4>{row.ref} · {row.intent}</h4><p>{row.need}</p>
    <dl><dt>Chiến dịch</dt><dd>{row.campaign.name} · {row.campaign.id}</dd><dt>Thị trường / kênh</dt><dd>{row.campaign.market} / {row.campaign.channel}</dd>
     <dt>Phụ trách</dt><dd>{row.owner}</dd><dt>Bước tiếp</dt><dd>{row.action}</dd><dt>Hạn</dt><dd>{row.due} · giờ Việt Nam</dd></dl>
    <button type="button" onClick={()=>void copy(row)}>Sao chép tóm tắt {row.ref}</button>
    {copied?.ref===row.ref&&<label>Tóm tắt để sao chép thủ công<textarea readOnly rows={7} value={copied.text} onFocus={e=>e.target.select()}/></label>}
   </li>)}</ul>}
  </div>
 </section>;
}
function InquiryForm({campaign,save}:{campaign:Campaign;save:(input:Input)=>boolean}){
 const [input,setInput]=useState(emptyInput);
 function set<K extends keyof Input>(k:K,value:Input[K]){setInput(previous=>({...previous,[k]:value}));}
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(save(input))setInput(emptyInput());
 }
 return <form className={styles.panel} method="post" noValidate onSubmit={submit} aria-label="Ghi một yêu cầu mẫu">
  <h3>Ghi một yêu cầu mẫu</h3>
  <p className={styles.notice}>Nguồn mẫu: <strong>{campaign.name}</strong> · {campaign.id} · {campaign.market} / {campaign.channel}</p>
  <label className={styles.salesConfirm}><input type="checkbox" checked={input.confirmed} onChange={e=>set("confirmed",e.target.checked)}/> Tôi xác nhận khách mẫu đã chủ động hỏi</label>
  <div className={styles.pair}>
   <label>Mã yêu cầu mẫu<input autoComplete="off" placeholder="DEMO-PQ001" maxLength={17} value={input.ref} onChange={e=>set("ref",e.target.value)}/></label>
   <label>Loại yêu cầu<select value={input.intent} onChange={e=>set("intent",e.target.value)}>{choices(intents)}</select></label>
  </div>
  <label>Nhu cầu cụ thể<select value={input.need} onChange={e=>set("need",e.target.value)}>{choices(needs)}</select></label>
  <label>Người phụ trách mẫu<select value={input.owner} onChange={e=>set("owner",e.target.value)}>{choices(owners)}</select></label>
  <div className={styles.pair}>
   <label>Bước tiếp theo<select value={input.action} onChange={e=>set("action",e.target.value)}>{choices(actions)}</select></label>
   <label>Hạn xử lý (giờ Việt Nam)<input type="date" min={ictDate()} value={input.due} onChange={e=>set("due",e.target.value)}/></label>
  </div>
  <div className={styles.actions}><button className={styles.primary} type="submit">Lưu bàn giao mẫu</button></div>
 </form>;
}
