"use client";
import {useState} from "react";
import {blank,channels,draftKey,edit,limits,markReady,markets,opener,packageText,restoreDrafts,validate,type Draft,type Field} from "../../../lib/revenue-preview/marketing";
import {campaignFrom,type Campaign} from "../../../lib/revenue-preview/handoff";
import styles from "./marketing.module.css";

function readDrafts(){
 try{return restoreDrafts(sessionStorage.getItem(draftKey));}
 catch{return restoreDrafts(null);}
}
export default function MarketingDraftDesk({startHandoff,invalidateCampaign}:{startHandoff:(c:Campaign)=>void;invalidateCampaign:(id:string)=>void}){
 const [drafts,setDrafts]=useState(readDrafts);
 const [selected,setSelected]=useState(drafts[0].id);
 const [attempted,setAttempted]=useState(false);
 const [notice,setNotice]=useState("");
 const [localOnly,setLocalOnly]=useState(false);
 const [manual,setManual]=useState<"post"|"internal"|null>(null);
 const d=drafts.find(item=>item.id===selected)||drafts[0];
 const errors=attempted?validate(d):{};
 const pkg=packageText(d);
 const campaign=campaignFrom(d);


 function update(rows:Draft[]){
  try{sessionStorage.setItem(draftKey,JSON.stringify(rows));}
  catch{setLocalOnly(true);}
  setDrafts(rows);
 }
 function change(key:Field,value:string){
  if(d.status==="ready"&&d[key]!==value){invalidateCampaign(d.id);setNotice("Đã chỉnh sửa. Cần đánh dấu sẵn sàng lại.");}
  else setNotice("");
  setManual(null);update(drafts.map(item=>item.id===d.id?edit(item,key,value):item));
 }
 function changeDraft(id:string){setSelected(id);setNotice("");setAttempted(false);setManual(null);}
 function addDraft(){
  if(drafts.length>=8)return;
  const next=blank(crypto.randomUUID());update([...drafts,next]);changeDraft(next.id);
 }
 function ready(){
  setAttempted(true);setManual(null);
  const next=markReady(d);
  if(!next){setNotice("Chưa thể bàn giao. Kiểm tra các mục bên dưới.");return;}
  update(drafts.map(item=>item.id===d.id?next:item));
  setNotice("Đã đánh dấu sẵn sàng bàn giao trong tab này. Chưa đăng, chưa gửi và chưa tạo lead.");
 }
 async function copy(kind:"post"|"internal"){
  setAttempted(true);setManual(null);
  if(!pkg){setNotice("Chưa thể sao chép. Kiểm tra các mục bên dưới.");return;}
  if(kind==="internal"&&d.status!=="ready")return;
  try{
   await navigator.clipboard.writeText(pkg[kind]);
   setNotice(kind==="post"?"Đã sao chép bài đăng; chưa xuất bản.":"Đã sao chép gói bàn giao; chưa gửi.");
  }catch{setManual(kind);setNotice("Không có quyền clipboard. Chọn và sao chép nội dung bên dưới.");}
 }
 const error=(name:Field)=>errors[name]?<small id={"marketing-error-"+name} className={styles.error}>{errors[name]}</small>:null;
 const aria=(name:Field)=>({ "aria-invalid": errors[name]?true:undefined,"aria-describedby":errors[name]?"marketing-error-"+name:undefined });
 return <section className={styles.desk} aria-labelledby="marketing-heading">
  <div className={styles.heading}><small>BOS · CÔNG CỤ THỬ</small><h1 id="marketing-heading">Bản nháp marketing</h1>
   <p>Chỉnh bài, xem trước và chuẩn bị nội dung bàn giao cho Sales. Công cụ không đăng bài, không nhắn khách và không ghi vào CRM.</p>
  </div>
  <div className={styles.toolbar}><label>Chọn bản nháp
   <select value={d.id} onChange={e=>changeDraft(e.target.value)}>{drafts.map((item,n)=><option key={item.id} value={item.id}>{n+1}. {item.name.trim()||"Không tiêu đề"} {item.status==="ready"?"· Sẵn sàng":"· Bản nháp"}</option>)}</select>
  </label><button type="button" onClick={addDraft} disabled={drafts.length>=8}>Tạo bản nháp</button></div>
  <p className={styles.storage}>{localOnly?"Trình duyệt chặn lưu phiên; thay đổi chỉ tồn tại đến khi tải lại.":"Tự lưu vào phiên của tab này. Đăng xuất hoặc đóng tab sẽ xóa bản nháp."} Không nhập dữ liệu khách.</p>
  <div className={styles.grid}>
   <div className={styles.panel}>
    <h2>Chỉnh nội dung</h2>
    <label>Tên nội bộ<input value={d.name} onChange={e=>change("name",e.target.value)} maxLength={limits.name} {...aria("name")}/>{error("name")}</label>
    <div className={styles.pair}>
     <label>Thị trường<select value={d.market} onChange={e=>change("market",e.target.value)} {...aria("market")}><option value="">Chọn thị trường</option>{markets.map(x=><option key={x}>{x}</option>)}</select>{error("market")}</label>
     <label>Kênh dự kiến<select value={d.channel} onChange={e=>change("channel",e.target.value)} {...aria("channel")}><option value="">Chọn kênh</option>{channels.map(x=><option key={x}>{x}</option>)}</select>{error("channel")}</label>
    </div>
    <label>Trang đích GoVietStay<input type="url" value={d.url} onChange={e=>change("url",e.target.value)} maxLength={limits.url} {...aria("url")}/>{error("url")}</label>
    <label>Tiêu đề bài<input value={d.title} onChange={e=>change("title",e.target.value)} maxLength={limits.title} {...aria("title")}/>{error("title")}</label>
    {d.id==="phu-quoc-ru-sample"&&<button type="button" onClick={()=>change("title",opener)}>Dùng câu mở đầu khác</button>}
    <label>Nội dung bài<textarea rows={7} value={d.body} onChange={e=>change("body",e.target.value)} maxLength={limits.body} {...aria("body")}/>{error("body")}</label>
    <label>Ghi chú cho Sales<textarea rows={4} value={d.handoff} onChange={e=>change("handoff",e.target.value)} maxLength={limits.handoff} {...aria("handoff")}/>{error("handoff")}</label>
   </div>
   <div className={styles.panel}>
    <h2>Xem trước</h2>
    <p className={styles.state} data-ready={d.status==="ready"}>{d.status==="ready"?"Sẵn sàng bàn giao · Chưa đăng":"Bản nháp · Chưa đăng"}</p>
    <p className={styles.notice}>Kênh chỉ là đề xuất. Kiểm tra quyền đăng và ngôn ngữ trước khi dùng bài.</p>
    <article aria-label="Nội dung sẽ sao chép" className={styles.preview}>
     <h3>{d.title.trim()||"Chưa có tiêu đề"}</h3>
     <p>{d.body.trim()||"Chưa có nội dung"}</p>
     <p>{d.url.trim()||"Chưa có trang đích"}</p>
    </article>
    <h3>Bàn giao Sales</h3><p className={styles.handoff}>{d.handoff.trim()||"Chưa có hướng dẫn xử lý lead."}</p>
    <div className={styles.actions}>
     <button type="button" onClick={()=>void copy("post")}>Sao chép bài đăng</button>
     <button type="button" className={styles.primary} onClick={ready}>Đánh dấu sẵn sàng bàn giao</button>
     <button type="button" disabled={d.status!=="ready"} onClick={()=>void copy("internal")}>Sao chép gói bàn giao</button>
     <button type="button" disabled={!campaign} onClick={()=>{if(campaign)startHandoff(campaign);}}>Ghi khách hỏi mẫu</button>
    </div>
    <p className={styles.feedback} role="status">{notice}</p>
    {manual&&pkg&&<label>Nội dung để sao chép thủ công<textarea readOnly rows={6} value={pkg[manual]} onFocus={e=>e.target.select()}/></label>}
   </div>
  </div>
 </section>;
}
